# Contributing to Wildmap

For a flight display bug, include the affected view, airport pair, travel date, expected result and actual result. Use synthetic timestamps with explicit UTC offsets when reporting time-zone errors. Remove passenger details, account data and tokens.

For a fix, add a small regression case that fails before the change. Run the tests in the README and include the result in your pull request. If you change the routing logic, regenerate the demo and check all four city pairs. Identify any views you could not test.

Only submit code and assets you have permission to share.
