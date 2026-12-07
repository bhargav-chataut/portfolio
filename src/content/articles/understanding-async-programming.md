<figure><img src="__BASE_URL__articles/understanding-async-programming-1.jpg" alt="" loading="lazy" decoding="async"><figcaption>Sync vs Async</figcaption></figure><h3><strong>Problem</strong>:</h3><p>In many programs, operations take time not because they require heavy computation, but because they are waiting on I/O (Input/Output).</p><p>Examples include:</p><ul><li>API calls (OpenAI, weather services, etc.)</li><li>Database queries</li><li>File reading/writing</li><li>Network requests</li></ul><p>During this waiting time, the program is essentially idle, even though the CPU could be doing other work.</p><p>Run this code and think of a better way to run it. You will find the Async Programming way at last:</p><pre><code>import time

def task(name):
    print(f&quot;{name} start&quot;)
    time.sleep(3)
    print(f&quot;{name} end&quot;)

def main():
    task(&quot;A&quot;)
    task(&quot;B&quot;)
    task(&quot;C&quot;)

main()</code></pre><h3>Idea:</h3><p>Instead of making the program wait for each I/O operation to finish before starting the next one, we can start multiple operations and let them progress concurrently.</p><p>For example, suppose we have three API calls: <strong>A, B, and C</strong>.</p><p>❌ Inefficient (Synchronous approach):</p><p>Start A → wait → finish A <br>Start B → wait → finish B <br>Start C → wait → finish C<br>Total time = A + B + C</p><p>✅ Efficient (Asynchronous approach):</p><p>Start A <br>Start B (while A is waiting) <br>Start C (while A and B are waiting)<br>Total time ≈ time of the slowest request</p><h3>Core Concept:</h3><p>Normal functions run from top to bottom and must complete before the next function starts.</p><p>However, async programming introduces a new type of function called a <strong>coroutine</strong>, which can pause execution at specific points and resume later.</p><p>This allows other tasks to run while one task is waiting.</p><h3>Mechanism:</h3><p>At the core of async programming is the <strong>event loop</strong>.</p><p>The event loop is responsible for:</p><ul><li>Running tasks</li><li>Pausing them when they reach a waiting point</li><li>Resuming them when they are ready</li><li>Switching between multiple tasks efficiently</li></ul><p>You can think of it as a scheduler that constantly decides: “Which task should run next?”</p><h3>Tool:</h3><p>Python provides a built-in library for async programming called <strong>asyncio</strong></p><p>It provides:</p><ul><li>async def → defines a coroutine</li><li>await → pauses execution until a result is ready</li><li>asyncio.gather() → runs multiple tasks concurrently</li><li>asyncio.run() → starts the event loop</li></ul><h3>Code Example:</h3><pre><code>import asyncio

async def task(name):
    print(f&quot;{name} start&quot;)
    await asyncio.sleep(3)
    print(f&quot;{name} end&quot;)

async def main():
    await asyncio.gather(
        task(&quot;A&quot;),
        task(&quot;B&quot;),
        task(&quot;C&quot;)
    )
asyncio.run(main())</code></pre><h4>What is happening here?</h4><ul><li>All tasks A, B, and C start almost immediately</li><li>Each task pauses at await asyncio.sleep(3)</li><li>While waiting, the event loop switches between tasks</li><li>After ~3 seconds, all tasks complete</li></ul>
