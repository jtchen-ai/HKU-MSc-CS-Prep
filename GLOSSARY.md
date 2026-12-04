# HKU MSc(CS) Written Test Glossary

Canonical terminology mastered and verified by the learner in this workspace. All future lessons, reference sheets, and learning records adhere to these exact terms.

## Probability

**Sample-Space Shrinking (Conditional Probability)**:
Restricting the universe exclusively to outcomes where the conditioning event $B$ occurs, so $P(A \mid B) = P(A \cap B) / P(B)$ (or $|A \cap B| / |B|$ for equally likely ordered outcomes).
_Avoid_: "Probability of A and B", treating unordered pairs like $\{3,6\}$ as equally likely to $\{5,5\}$

**Bayes' Theorem (Branch-Weight Update)**:
Inverting a known forward probability $P(E \mid H_k)$ into a posterior probability $P(H_k \mid E)$ by dividing the target branch's integer-scaled joint weight $P(H_k)P(E \mid H_k)$ by the sum of all branches producing evidence $E$.
_Avoid_: Confusing $P(E \mid H)$ with $P(H \mid E)$

**Inclusion–Exclusion (Two-Event Union)**:
Computing the probability of a union without double-counting the overlap: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
_Avoid_: Adding $P(A) + P(B)$ directly when $A$ and $B$ are not mutually exclusive

**Set-Union Conditioning**:
Applying **Sample-Space Shrinking** onto $A \cup B$: because $A \subseteq A \cup B$ and $A \cap B \subseteq A \cup B$, the numerators simplify directly to $P(A)$ and $P(A \cap B)$ over the **Inclusion–Exclusion** denominator $P(A \cup B)$.
_Avoid_: Subtracting $P(A \cap B)$ from the numerator $P(A)$

**Base-Rate Neglect**:
Mistaking a high detector sensitivity $P(+ \mid D)$ for the posterior $P(D \mid +)$ by ignoring a small prior $P(D)$ and its large implicit complement $1 - P(D)$; resolved via a 10,000-unit **Bayes' Theorem** integer table.
_Avoid_: Skipping the $1 - P(D)$ healthy/clean branch in false-positive calculations

**At-Least-One Complement Rule**:
For independent events with probabilities $p_1, \dots, p_k$, computing $P(\text{at least one occurs}) = 1 - \prod_{i=1}^k (1 - p_i)$ and cancelling telescoping fractions before multiplying.
_Avoid_: Summing $p_1 + \dots + p_k$ or enumerating all $2^k - 1$ non-empty subsets

**Variance Shortcut ($E[X^2]$ Identity)**:
Rearranging $\mathrm{Var}(X) = E[X^2] - (E[X])^2$ into $E[X^2] = \mathrm{Var}(X) + (E[X])^2$, combined with linearity $E[aX^2+bX+c] = aE[X^2]+bE[X]+c$ and $\mathrm{Var}(aX+b) = a^2\mathrm{Var}(X)$.
_Avoid_: Substituting $(E[X])^2$ for $E[X^2]$ or adding $+b$ to variance

**Fréchet Intersection Bounds**:
Without an independence assumption, bounding $P(A \cap B)$ tightly by $\max(0, P(A) + P(B) - 1) \le P(A \cap B) \le \min(P(A), P(B))$ via **Inclusion–Exclusion** and $P(A \cup B) \le 1$.
_Avoid_: Assuming $P(A \cap B) = P(A)P(B)$ when independence is not stated

**Skewness (Right- vs Left-Skewed)**:
Asymmetry named after the direction of the long tail, which pulls the mean toward extreme values: Right-skewed (positively skewed) has Mean > Median; Left-skewed (negatively skewed) has Mean < Median.
_Avoid_: Naming skewness after the side where the peak sits

## Combinatorics, Logic & Recurrences

**Gap Insertion (Non-Adjacent Seating)**:
Placing $m$ unrestricted distinct items first ($m!$ ways, creating $m+1$ gaps including both ends) and inserting $r$ restricted items into separate gaps ($P(m+1, r)$ if distinct, $\binom{m+1}{r}$ if identical).
_Avoid_: Using $m-1$ interior gaps only and forgetting the two outer ends

**Circular Permutation (Rotation-Equivalent)**:
Fixing one item as a reference point to eliminate $n$ rotational symmetries, yielding $(n-1)!$ total circular arrangements; two non-adjacent items equal $(n-1)! - 2(n-2)!$.
_Avoid_: Forgetting the $2!$ internal ordering factor when bundling two adjacent people

**Integer Divisibility Inclusion–Exclusion**:
Counting integers in $1 \dots N$ divisible by $a$ or $b$ via $\lfloor N/a \rfloor + \lfloor N/b \rfloor - \lfloor N / \mathrm{lcm}(a,b) \rfloor$.
_Avoid_: Dividing by $a \times b$ when $\gcd(a,b) > 1$

**Quantifier & De Morgan Negation**:
Flipping universal/existential quantifiers ($\forall \leftrightarrow \exists$) and flipping inner connectives ($\lor \leftrightarrow \land$) simultaneously.
_Avoid_: Negating only the inner predicate while leaving "every" unchanged

**Outer-Brace Peeling (Set Membership `∈`)**:
Testing $x \in S$ by removing only the single outermost `{ }` of $S$ and checking whether $x$ appears verbatim as a top-level element.
_Avoid_: Reaching inside nested braces so `4` mistakenly matches `{4}` or `∅` matches `{∅}`

**Fixed-Point Recurrence Shift**:
Solving $C_n = a C_{n-1} + b$ by finding $r = ar + b$, shifting to the geometric sequence $C_n - r = a(C_{n-1} - r)$, and verifying candidates against $n = 1, 2, 3$.
_Avoid_: Verifying MCQ closed forms only at $n = 1, 2$ where linear distractors can collide
