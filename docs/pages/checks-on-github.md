# The checks before GitHub and with GitHub

- Kind: Comparison

How long the old Studio's checks take in a session and on GitHub's machines, measured on 29 December 2026, and where each kind runs from now on.

## The short answer

> The unit checks of one step take about 14 minutes on GitHub where a session needed about an hour, and the full walk takes about 20 minutes where one session needed six and a half hours. Nobody runs them by hand any more.

## The measured times

Each was run three times on GitHub. The times are minutes.

| Kind of check | In a session | On GitHub, three runs | Machines |
|---|---|---|---|
| **Unit checks of one pull request** | 55 to 65 | 14.1, 14.8, 13.2 | 11 |
| **Full walk, at the end of a stage** | about 390 in one session, about 120 in three | 20.4, 20.6, 20.5 | 33 |
| Inside the walk: unit checks | 50, and 5 to 15 more | 13.7, 16.6, 13.8 | 10 |
| Inside the walk: the blocks of the walk | 190 | 20.0, 20.4, 20.2 | 13 |
| Inside the walk: the app page | 96 | 17.3, 18.3, 17.8 | 6 |
| Inside the walk: points, programs, built page | 44 | 15.4, 16.1, 19.3 | 4 |

In the first walk GitHub lost one machine. That machine was run again, and the walk was whole then. The second and third were green at once.

## Where each kind runs

### On GitHub (recommended)

The unit checks of every pull request, by themselves, and the full walk at the end of a stage, started with one button.

- For: four times faster for a step, about nineteen times faster for a full walk.
- For: free, because the repository is public.
- For: a worker and a reviewer no longer wait an hour each for the same checks.
- Against: about 40 machines run at once, so a walk and several pull requests together wait a little.
- Against: a few checks are red now and then when many run side by side. The job runs each of them again alone, and each has a step of its own for later.

### In a session

Building a step, reviewing it, and the quick checks of the files a step changed.

- For: they need judgement, or take seconds, and the session has the answer at once.
- Against: anything long holds a session for an hour, which is why it moved.

## What is left out altogether

A step that leaves the built Studio the same, byte for byte, runs no block of the walk and no pressed point: the same bytes cannot behave differently. A program compares them in seconds.
The unit checks still run for such a step, on GitHub, because some of them read the source files and not the built page.

## What is not tried

- A pull request from somebody outside the project.
- A check that hangs on GitHub's machines: seen only in tests, where it is stopped after 35 minutes, red and named.
