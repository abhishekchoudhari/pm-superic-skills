# Sequential and fixed-horizon testing

Choose the right testing approach before collecting data.

| Approach | When to use | Key rule | Risk |
|---|---|---|---|
| Fixed-horizon | Accuracy is critical, traffic is predictable | Commit to a sample size upfront; read results only once | Inflated false positive rate if you peek |
| Sequential testing | Fast-moving products, need to stop early | Uses alpha-spending function to allow interim looks | Slightly less statistical power |
| Bayesian testing | When you want probability-of-being-best, not binary significance | Specify priors, interpret posterior | Requires more setup, harder to explain |

**Choosing an approach (default: fixed-horizon).** Use fixed-horizon unless one of the two conditions below applies. Use sequential testing when the PM must look at results during the test, for example to stop early for a harmful change, and waiting has a high cost (illustrative: a week of a live loss). Use Bayesian testing when the question is which variant is probably better and a probability statement will help the decision more than a binary significance call. Weigh two inputs: how often the PM will look at the data, and the cost of a wrong ship. A high cost of a wrong ship points to fixed-horizon with a fixed end date. Recommend the approach; the owner decides and records the choice.

**Peeking problem:** Reading fixed-horizon results before the planned sample size is reached inflates your false positive rate. A test designed for p<0.05 becomes effectively p<0.15 if you check results 5 times and stop at the first significant result (illustrative figure; it grows with every extra look). Use sequential testing if you need to monitor actively.

---
