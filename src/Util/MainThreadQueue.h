#pragma once

#include <functional>

namespace OSF::Util
{
	// Posts a_task onto Starfield's single-threaded main-thread drain (RE::BSService::TaskQueue).
	// Fail-closed guarantees:
	//  1. Refuses posting when the queue singleton is null or queueing is disabled (g_bUseTaskQueue == 0).
	//  2. If the caller already owns the drain, bounces through a Win32 threadpool callback so
	//     BSService::TaskQueue enqueues for a later pass instead of executing synchronously inline.
	//  3. Re-verifies drain ownership inside the queued task before running a_task.
	//  4. If a_task is dropped on any path without executing, invokes a_onDrop (when provided).
	bool PostToMainThread(std::function<void()> a_task, std::function<void()> a_onDrop = {});
}
