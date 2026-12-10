# Theme Park Line Simulator Optional Lab

## Objective

1. Use queues to simulate the line for a theme park ride.
2. Run experiments to find out how ride size, ride speed, and FastPass change wait times.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| queue | an abstract data structure that follows the "first in, first out" property |
| simulation | a program that models a real system over time, so you can test changes without building anything |
| wait time | how many minutes a rider spends in line, from arriving to boarding |
| throughput | how many riders a ride can handle per minute |
| FastPass | a second, shorter line. FastPass riders get some of the seats on every car. |

## Your Task

A theme park wants to know how long the lines will be for its new roller coaster before they build it. You'll write a simulation of one day at the ride, minute by minute, then use it to answer their questions.

Following the steps below, you will create the following:

1. A [`Rider` class](#rider)
2. A [`Ride` class](#ride) with a queue for its line
3. A [`Simulation` class](#simulation) that runs one day at the park
4. A [FastPass line](#fastpass)
5. A [report](#report) that answers the park's questions
6. [Javadoc comments](#javadoc) for your `Rider`, `Ride`, and `Simulation` classes

You can use your own `Queue` from the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) (changed to hold `Rider` objects), or Java's `Queue<Rider> line = new LinkedList<>();`. Test each step as soon as you write it.

### <a id="rider"></a>Step 1: The `Rider` Class

| Instance Variable | Description |
| --- | --- |
| `int arrivalMinute` | The minute the rider got in line |
| `boolean hasFastPass` | Whether the rider has a FastPass (you'll use this in Step 4) |

Give `Rider` a constructor and getters.

### <a id="ride"></a>Step 2: The `Ride` Class

| Instance Variable | Description |
| --- | --- |
| `int carCapacity` | How many riders fit in one car |
| `int minutesPerRun` | How often a car leaves: every this many minutes |
| `Queue<Rider> line` | The riders waiting, in order |

You'll also need instance variables to keep track of how many riders have boarded, their total wait, and the longest wait.

| Method | What it does |
| --- | --- |
| `Ride(int carCapacity, int minutesPerRun)` | Makes a ride with an empty line. |
| `void arrive(Rider rider)` | Adds a rider to the back of the line. |
| `void tick(int minute)` | If a car leaves this minute (when `minute` is a multiple of `minutesPerRun`), boards riders from the front of the line until the car is full or the line is empty. Records each rider's wait: `minute - arrivalMinute`. |
| `int getRidersServed()` | Returns how many riders have boarded. |
| `double getAverageWait()` | Returns the average wait of the riders who boarded. |
| `int getLongestWait()` | Returns the longest wait of any rider who boarded. |
| `int getLineLength()` | Returns how many riders are still in line. |

Test it by hand before adding randomness. Make a ride with a car capacity of `2` that leaves every `3` minutes. Seven riders arrive at minutes `0, 0, 1, 1, 1, 2, 4`. For minutes `0` through `9`, first call `arrive` for any riders arriving that minute, then call `tick`:

| Minute | Arrives | Car leaves? | Boards (wait) | Line after |
| --- | --- | --- | --- | --- |
| 0 | A, B | Yes | A (0), B (0) | |
| 1 | C, D, E | No | | C D E |
| 2 | F | No | | C D E F |
| 3 | | Yes | C (2), D (2) | E F |
| 4 | G | No | | E F G |
| 6 | | Yes | E (5), F (4) | G |
| 9 | | Yes | G (5) | |

At the end: `7` riders served, an average wait of about `2.57` minutes, a longest wait of `5`, and `0` left in line.

### <a id="simulation"></a>Step 3: Simulate a Day

In a `Simulation` class, run a 10-hour day: minutes `0` through `599`.

- Each minute, a random number of new riders arrive, from `0` to `4`. Use `Random`'s `nextInt()`.
- Then call `tick` for that minute.
- At the end of the day, print the riders served, the average wait, the longest wait, and how many riders were still in line when the park closed.

Start with a car capacity of `8` and a car every `5` minutes. Run it a few times. Your numbers will change each time, because the arrivals are random.

### <a id="fastpass"></a>Step 4: Add FastPass

Give `Ride` a second queue, `fastPassLine`, and an `int fastPassSeats`: how many seats in each car are saved for FastPass riders.

- In `arrive`, FastPass riders go in the FastPass line, and everyone else goes in the regular line.
- In `tick`, fill the FastPass seats from the FastPass line first. Fill the rest of the car from the regular line. If there are still empty seats, fill them from whichever line still has riders. A seat should never go empty while someone is waiting.
- Track the average wait for FastPass riders and regular riders separately.

In `Simulation`, give each new rider a 1 in 5 chance of having a FastPass.

### <a id="report"></a>Step 5: Answer the Park's Questions

Run experiments to answer each question below. Change one thing at a time, and run each setup at least 3 times, because one random day can be lucky or unlucky. Record your results in a table like this:

| Car capacity | Minutes per run | FastPass seats | Average wait | Longest wait | Left in line |
| --- | --- | --- | --- | --- | --- |
| 8 | 5 | 0 | | | |
| | | | | | |

1. With a car every 5 minutes and no FastPass, what's the **smallest car capacity** that keeps the line from growing all day?
2. Is it better to make the car **twice as big** or to send cars **twice as often**? Why?
3. With a car capacity of `10`, a car every `5` minutes, and `5` FastPass seats, how much shorter is the FastPass wait than the regular wait? How much longer does the regular wait get compared to no FastPass at all?

> Riders arrive at about 2 per minute, on average. Compare that to how many riders the ride can take per minute (its **throughput**). What do you notice?

### <a id="javadoc"></a>Step 6: Javadoc

Add Javadoc comments to your `Rider`, `Ride`, and `Simulation` classes and each of their methods, then generate the Javadoc HTML reference. See Step 3 of the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) if you need a refresher.

## Tips, Tricks, and Resources
- [Java `Random` (W3 Schools)](https://www.w3schools.com/java/java_howto_random_number.asp)
- [Stack and Queue Notes](#Data-Structures-and-Algorithms/Stack-and-Queue-Notes)

## Extensions
1. Make the arrival rate change during the day: slow in the morning, busiest at lunch, and slow again in the evening.
2. Add a second ride, and let each new rider pick the one with the shorter line.
3. Give some riders a "patience" limit. If they've waited longer than their limit, they leave the line. How many riders does each setup lose?
4. Graph the line length over the day for a few setups.

## Reflection Questions
1. Why is a queue the right data structure for a ride line? What would happen to wait times with a stack instead?
2. What happened when the ride's throughput was just barely more or less than the arrival rate? Why does a small change make such a big difference?
3. Did FastPass make the **average** wait for everyone go up, go down, or stay the same? Why?
4. Why do we run each setup several times instead of just once?

## How to Submit

Attach your GitHub repository (with your Javadoc) and your results table to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
