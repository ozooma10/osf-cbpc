#include "Util/MainThreadQueue.h"

#include "RE/B/BSService.h"

#ifndef WIN32_LEAN_AND_MEAN
#define WIN32_LEAN_AND_MEAN
#endif
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <Windows.h>
#ifdef ERROR
#undef ERROR
#endif

#include <cstdint>
#include <memory>
#include <utility>

namespace OSF::Util
{
	namespace
	{
		// Proven on Starfield 1.16.242 / 1.16.244 (OSF RE engine.main_thread_task_queue).
		constexpr REL::ID kUseTaskQueueID{ 810305 };
		constexpr REL::ID kDrainOwnerTidID{ 923104 };

		[[nodiscard]] bool IsQueueEnabled() noexcept
		{
			static const REL::Relocation<const std::uint8_t*> enabled{ kUseTaskQueueID };
			return *enabled == 1;
		}

		[[nodiscard]] std::uint32_t GetDrainOwnerThreadID() noexcept
		{
			static const REL::Relocation<const std::uint32_t*> ownerTid{ kDrainOwnerTidID };
			return *ownerTid;
		}

		struct DropGuard
		{
			std::function<void()> onDrop;
			bool                  executed{ false };

			~DropGuard()
			{
				if (!executed && onDrop) {
					onDrop();
				}
			}
		};
	}

	bool PostToMainThread(std::function<void()> a_task, std::function<void()> a_onDrop)
	{
		auto guard = std::make_shared<DropGuard>(DropGuard{ std::move(a_onDrop), false });
		if (!a_task) {
			return false;
		}

		auto* queue = RE::BSService::TaskQueue::GetSingleton();
		if (!queue || !IsQueueEnabled()) {
			return false;
		}

		const auto selfTid = static_cast<std::uint32_t>(::GetCurrentThreadId());
		if (GetDrainOwnerThreadID() == selfTid) {
			struct BouncePayload
			{
				std::function<void()>      task;
				std::shared_ptr<DropGuard> guard;
			};

			auto* payload = new BouncePayload{ std::move(a_task), std::move(guard) };
			const bool submitted = ::TrySubmitThreadpoolCallback(
				[](PTP_CALLBACK_INSTANCE, PVOID a_ctx) {
					std::unique_ptr<BouncePayload> bounced(static_cast<BouncePayload*>(a_ctx));
					auto* q = RE::BSService::TaskQueue::GetSingleton();
					if (!q || !IsQueueEnabled() ||
						GetDrainOwnerThreadID() == static_cast<std::uint32_t>(::GetCurrentThreadId())) {
						return;
					}
					q->AddTask([task = std::move(bounced->task), g = std::move(bounced->guard)]() mutable {
						if (GetDrainOwnerThreadID() != static_cast<std::uint32_t>(::GetCurrentThreadId())) {
							return;
						}
						g->executed = true;
						task();
					});
				},
				payload,
				nullptr) != FALSE;
			if (!submitted) {
				delete payload;
				return false;
			}
			return true;
		}

		queue->AddTask([task = std::move(a_task), g = std::move(guard)]() mutable {
			if (GetDrainOwnerThreadID() != static_cast<std::uint32_t>(::GetCurrentThreadId())) {
				return;
			}
			g->executed = true;
			task();
		});
		return true;
	}
}
