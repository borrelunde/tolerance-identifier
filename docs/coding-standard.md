# Coding standard

Write code that another developer can understand, test and change safely.
Make the business rule visible at the call site and give it one place to
change.

Use these principles for new code and refactoring. The examples follow a
parcel delivery service from weighing a parcel to requesting a quote.
They use TypeScript and Jest. Adapt the syntax, naming and layout to
your language and follow the project's formatter when one is configured.

- [Design](#separate-concerns) covers responsibilities, value objects and
  [SOLID principles](#apply-the-solid-principles).
- [Naming conventions](#naming-conventions) and
  [readability](#write-code-for-human-readers) cover everyday coding decisions.
- [Test-driven development](#drive-the-design-with-tests) walks through
  a boundary case. [Writing unit tests](#write-focused-unit-tests)
  covers naming, assertions and test doubles.

## Start with observable behaviour

- **New behaviour.** Describe an input, the expected result and any visible
  side effects. Prefer [test-driven development](#drive-the-design-with-tests)
  to work out the public interface one example at a time.
- **Bug fixes.** Reproduce the failure with the smallest example that
  demonstrates it. Check that the test fails for the expected reason and
  keep it as a regression test.
- **Refactoring.** Identify what callers rely on, including errors and side
  effects. Run the relevant tests. Add a passing test for any important
  behaviour they miss. Change one thing at a time and rerun the tests.
  Separate intentional behaviour changes from structural changes so
  reviewers can tell them apart.

## Separate concerns

Group code that changes for the same reason. Give each rule a clear
owner and keep dependencies pointing towards the business logic.

- **Domain** defines the business rules. A carrier decides whether it
  accepts a parcel of a given weight.
- **Application** coordinates the work. It selects an eligible carrier
  and requests a booking.
- **Input and presentation** translate between the user and the domain.
  A form reads the weight in grams and displays the booking result.
- **Infrastructure** connects to external systems. An API client sends
  the booking request to the carrier.

These responsibilities can be functions in a small program. Introduce
separate modules when that makes a rule easier to find, test or change.
A change to the form layout should leave carrier eligibility untouched.

## Model the domain with value objects

- **Domain-driven design.** Use the vocabulary of the people who work
  in the domain. Give distinct concepts distinct names and types. For
  example, a parcel's weight and a delivery distance have different units
  and rules even if both arrive as numbers.
- **Prefer domain types to primitives.** Use a value object when a value
  has units, validation rules or behaviour, or when callers could easily
  swap unrelated arguments. Use a constrained type for a small set of
  codes. Keep primitives for simple local calculations, external formats
  and values whose meaning is already clear.
- **Protect invariants.** An invariant is a rule that must hold for every
  valid instance. Check it at construction and preserve it in every
  operation. Keep rules that vary by context with the object that makes
  the decision. A carrier can reject a perfectly valid weight.
- **Immutability.** Compare value objects by their contents. Return a new
  value from an operation that changes those contents. Keep mutable data
  private and copy it where callers could otherwise change it through a
  shared reference. A read-only field can still refer to a mutable list.

### Example of an immutable value

In this example, weights are positive whole grams within JavaScript's
safe integer range. Both construction and addition enforce that rule.

```typescript
/**
 * Represents the weight of a parcel or one of its parts in whole grams.
 */
export class Weight {

    /**
     * Creates a weight in whole grams.
     *
     * The constructor is private so callers specify the unit through
     * the factory method.
     *
     * @param grams the weight in grams.
     * @throws RangeError if grams is not a positive safe integer.
     */
    private constructor(private readonly grams: number) {
        // Use safe integers so a one-gram difference remains detectable.
        if (!Number.isSafeInteger(grams) || grams <= 0) {
            throw new RangeError("Weight must be a positive safe integer in grams.");
        }
    }

    /**
     * Creates a weight from a whole number of grams.
     *
     * @param grams the weight in grams, from 1 through Number.MAX_SAFE_INTEGER.
     * @throws RangeError if grams is not a positive safe integer.
     */
    static fromGrams(grams: number): Weight {
        return new Weight(grams);
    }

    /**
     * Combines two weights without changing either one.
     *
     * @param other the weight to add.
     * @returns a new weight equal to the sum in grams.
     * @throws RangeError if the sum exceeds Number.MAX_SAFE_INTEGER grams.
     */
    plus(other: Weight): Weight {
        return Weight.fromGrams(this.grams + other.grams);
    }

    /**
     * Checks whether the weight fits within an inclusive limit.
     *
     * @param limit the maximum permitted weight.
     * @returns true if the weight is less than or equal to the limit.
     */
    fitsWithin(limit: Weight): boolean {
        return this.grams <= limit.grams;
    }

    /**
     * Compares two weights by value.
     *
     * @param other the weight to compare with this one.
     * @returns true if both weights represent the same number of grams.
     */
    equals(other: Weight): boolean {
        return this.grams === other.grams;
    }
}
```

Two separate calls to `Weight.fromGrams(750)` produce equal values.
In application code, `first.equals(second)` compares their weights in
grams. JavaScript's `first === second` compares object identity.

## Design objects and interfaces

- **Encapsulation.** Put behaviour with the information it needs. Ask a
  weight whether it fits within a limit. This keeps callers from repeating
  unit conversions and deciding independently whether the limit includes
  the exact weight.
- **Composition over inheritance.** Assemble objects from smaller parts
  when their behaviour can vary independently. For example, give a
  carrier a pricing policy and an acceptance policy. A new price schedule
  can then reuse the same acceptance rules. Use inheritance only when
  the derived type can honour the full contract of the base type.
- **Functions and classes.** Use an object to protect a value or manage
  state across operations. Use a function for a self-contained calculation
  that needs only its arguments. Keep implementation details private and
  expose the smallest useful public interface.

### Apply the SOLID principles

- **Single responsibility** gives each component one reason to change.
  Keep form parsing separate from carrier eligibility.
- **Open/closed** lets you extend a rule without rewriting the common
  algorithm. Add a carrier to the list the selector already searches.
- **Liskov substitution** requires every implementation to honour the
  same contract. If `accepts(weight)` promises a boolean for any valid
  weight, an overweight parcel should produce `false` without throwing.
- **Interface segregation** limits each interface to what its callers
  need. A carrier selector needs `accepts`. Label printing and
  cancellation belong elsewhere.
- **Dependency inversion** keeps business rules independent of external
  systems. Let the booking service define the operations it needs and
  pass it a carrier client that implements that interface.

Introduce an abstraction when you can describe what varies and what
stays the same. A second implementation, a hard-to-test dependency or
a repeated business rule can reveal where that boundary belongs.

### Use fluent interfaces for readable expressions

Design a fluent interface so each call leads naturally to the next.
Return a meaningful value at each step and make the final result clear.
This example uses the `Weight` class above to check a parcel against an
inclusive weight limit.

```typescript
const contents = Weight.fromGrams(750);
const packaging = Weight.fromGrams(50);
const limit = Weight.fromGrams(800);

const accepted = contents.plus(packaging).fitsWithin(limit);
```

The result is `true` at exactly 800 g. The contents still weigh 750 g.
Name the intermediate result `packedWeight` if another calculation
needs it. Keep actions such as booking a shipment and sending a receipt
in separate statements so readers can see their order and handle
failures.

## Naming conventions

Use one term for each concept across code, tests and documentation.
Choose the name by the role it plays. The examples below use TypeScript.

### Classes, interfaces and types

Use `PascalCase` for type names. Distinguish them by what they represent.

- **Classes** name a concrete concept or implementation. Use a singular
  noun such as `Weight`, `Shipment` or `LocalQuoteProvider`.
- **Interfaces** name the role or contract a caller needs. For example,
  `LocalQuoteProvider` implements `QuoteProvider`. Omit the `I` prefix.
- **Type aliases** name the concept shared by the allowed values.
  For example, `type DeliverySpeed = 'standard' | 'express';`.
- **Enums**, when used, take a singular name. Use `PascalCase` for
  members too, as in `ShipmentStatus.InTransit`. Omit the `Enum` suffix
  and avoid repeating the type name in each member.

### Constants, variables and fields

Choose the casing by what the value represents. Both
`GRAMS_PER_KILOGRAM` and `packedWeight` can use `const`, but only
the conversion factor stays the same for every parcel.

- **Shared constants** use `UPPER_SNAKE_CASE` for fixed values and
  reference data defined at module level. For example,
  `const GRAMS_PER_KILOGRAM = 1000;`.
- **Local variables** use `camelCase` with both `const` and `let`.
  For example, `const packedWeight = contents.plus(packaging);` and
  `let retryCount = 0;`.
- **Fields and properties** use `camelCase`, including private and
  read-only fields. For example, `private static readonly retryLimit = 3;`.
  Preserve standardised codes and field names required by external formats.
- **Parameters** use `camelCase` and describe the value's role.
  Distinguish `packedWeight` from `weightLimit`. Include the unit for
  a raw number, as in `maximumWeightInGrams`.
- **Booleans** read as positive predicates, such as `isAvailable`,
  `hasTrackingNumber` or `canShip`.
- **Collections** use a plural noun such as `shipments`. For a lookup,
  include the key when useful, as in `carriersById`.

### Functions and methods

Use `camelCase` and read the name at the call site. In
`weight.fitsWithin(limit)`, the receiver already tells the reader
what the method compares.

- **Actions** start with a verb that reveals the effect, such as
  `bookShipment` or `cancelBooking`.
- **Queries** describe the result or decision, such as
  `findEligibleCarriers` or `fitsWithin`.
- **Factories** name the input or construction rule, as in
  `Weight.fromGrams(750)`.
- **Getters** name the value they return, as in `shipment.getWeight()`.

### Files and tests

- **Class and function files** match the main export, including case. Use
  `Weight.ts` for the class and `firstQuote.ts` for the function.
- **Reference data files** use lowercase words separated by hyphens.
  For example, `shipping-rates.ts` exports `SHIPPING_RATES`.
- **Test files** keep the subject's name and add the test runner's
  suffix, as in `Weight.test.ts`. For behaviour spanning several
  modules, name the scenario, as in `CarrierSelection.test.ts`.
- **Test names** describe the expected behaviour. Use `When` and
  `And` for shared conditions. State the outcome in the present tense
  or use `Should` followed by a verb. See
  [Organise and name cases](#organise-and-name-cases).

## Write code for human readers

- **Renaming.** Replace vague names such as `data`, `temp` and `process`
  with the specific role or action. If a useful name needs two unrelated
  verbs, check whether the function has two responsibilities. When
  renaming a public symbol, check callers, documentation and compatibility.
- **Control flow.** Keep each function focused on one task. Handle invalid
  inputs and early exits before the main path. Give complex conditions
  names that explain the decision. Prefer a named intermediate result
  when a reader would otherwise have to trace several nested calls.
- **Duplication.** Share a business rule when every use must change
  together. Keep similar-looking rules separate when they can evolve
  independently. Two carriers with the same weight limit today may
  change their limits at different times.
- **Layout.** The TypeScript examples use four spaces per indentation
  level and a blank line after the opening brace of a class and between
  members. Keep each documentation block directly above its declaration.
- **Comments.** Describe the responsibility of each class and interface.
  Explain why a constructor is private and what its factories accept.
  Document choices a caller could miss, such as whether a limit includes
  the endpoint. Leave self-explanatory getters uncommented.
- **JSDoc.** Start a method summary with a verb. Leave a blank comment
  line before the tags. Use `@param` for meaning, units and bounds in
  signature order, `@returns` for interpreting the result and `@throws`
  for the error type and trigger. See the [Weight example](#example-of-an-immutable-value).

## Make failure and side effects explicit

- **Expected outcomes.** Distinguish invalid input, a valid request with
  no result and a failed operation. For example, a malformed weight needs
  correction, a parcel that no carrier accepts needs another delivery
  option, and a booking timeout may require checking whether the carrier
  already created the shipment.
- **Error handling.** Handle an error where the caller can recover or add
  useful context. Preserve the underlying cause when translating errors.
  Avoid silently turning unexpected failures into empty results.
- **State and side effects.** Keep calculations deterministic. Pass in
  dependencies such as the clock when they influence a decision. Keep
  writes and network calls visible to the caller. Give mutable state a
  clear owner and lifetime.

## Drive the design with tests

Test-driven development (TDD) starts with a caller's problem. Write the
call you would like to make before deciding how to implement it. A test
that asks whether a parcel fits a limit suggests a query on `Weight`.
Callers can then make that decision without reading the private number
of grams or duplicating the comparison.

### Work through one red–green–refactor cycle

Suppose `fitsWithin` uses `<`. For an 800 g limit, it accepts 799 g
and rejects 801 g. It also rejects exactly 800 g, which the carrier
accepts. Start with a test for that boundary.

Use a project where Jest compiles TypeScript and provides its test
functions as globals. To reproduce the bug in isolation, copy the
[Weight class](#example-of-an-immutable-value) into a new test file.
In that copy, change `this.grams <= limit.grams` in `fitsWithin` to
`this.grams < limit.grams`. Add this test below the class.

```typescript
describe('Weight', () => {

    test('Should fit when the parcel weighs exactly the limit', () => {
        const packedWeight = Weight.fromGrams(800);
        const limit = Weight.fromGrams(800);
        const result = packedWeight.fitsWithin(limit);
        expect(result).toBe(true);
    });
});
```

1. **Red.** Run the new test against the first version. Expect `true`
   and confirm it returns `false`. A broken import or a test that never
   runs tells you nothing about the boundary.
2. **Green.** Restore `this.grams <= limit.grams` and confirm the test
   passes. Add two cases for the same limit. Expect `true` for 799 g
   and `false` for 801 g. Run all three. The 801 g case catches an
   implementation that always returns `true`.
3. **Refactor.** With the tests passing, look for repeated setup.
   In this example, the three cases share a limit and differ only in
   their inputs and results. Replace them with
   [one parameterised test](#test-boundaries-and-errors).
   Check that Jest still reports three passing cases with distinct names.

Repeat for the next behaviour. If the next case needs a database just
to compare two weights, separate the decision from loading the data.
If a test needs several unrelated collaborators, reconsider how much
work the object does. Let this feedback shape the design.

## Write focused unit tests

A good test reads as an example of the behaviour it specifies. A reader
should understand the conditions, the expected outcome and, when needed,
why that outcome is correct.

Exercise one observable behaviour through a public interface. A unit
can include several objects working together. A change to a private
helper should leave the tests intact if the behaviour stays the same.
The examples use Jest. Use the equivalent features of your test runner.

### Organise and name cases

- **Subject.** Name the outer `describe` after the class, function or
  behaviour under test. Put simple cases directly under it.
- **Context.** When several tests share a condition, group them in a
  `describe` starting with `When`. Use `And` for a further condition
  within that group. Keep setup at the narrowest level that shares it.
- **Expected behaviour.** A present-tense verb describes an observable
  result, as in `Accepts a parcel weighing exactly 800 g`. Use `Should`
  to express a rule or expectation, as in `Should ask the first provider
  for a quote`. Use `Should not` for an action that must never happen.
- **Distinguishing details.** Let the surrounding groups supply shared
  context. Include the input and units that distinguish each case.
  Keep the phrasing consistent across closely related cases.
- **Review.** Read the suite and case names together as a failure report.
  Check that the body calls the operation named in the title. When copying
  a test for a different unit, check the factory, input and expectation.
  A passing test can still exercise the wrong conversion.

### Explain the reasoning behind a test

Add a comment when the name and setup leave a reader wondering why the
test exists or why the result is correct. Explain which business rule
or reference table determines the outcome, why a boundary value matters
or which regression the example guards against. Explain any unusual
setup that makes the case possible. A suite-level comment
can explain how several objects work together to provide the behaviour
under test.

Place the comment immediately above the smallest group or individual
test it explains. Omit comments that repeat the title, narrate the code
or describe an old implementation.

### Arrange, act and assert

1. **Arrange** real values through their public factories. Share
   immutable examples and stateless collaborators within a suite.
   Extract repeated construction into a small local helper, keeping
   the inputs that decide the outcome visible in each test.
2. **Act** through the public operation in each test. Name the result
   when it makes the assertion easier to read. A short query can go
   directly inside `expect`.
3. **Assert** the outcome promised by the test name.

### Favour one assertion per test

Give each independently useful failure its own test. For example,
addition can return the right total but change the original weight.
Separate tests make it clear which promise failed.

```typescript
describe('Weight', () => {

    describe('When adding packaging', () => {

        const packaging = Weight.fromGrams(50);

        test('Should include the packaging in the total weight', () => {
            const contents = Weight.fromGrams(750);
            const packedWeight = contents.plus(packaging);
            expect(packedWeight).toStrictEqual(Weight.fromGrams(800));
        });

        test('Should not change the weight of the contents', () => {
            const contents = Weight.fromGrams(750);
            contents.plus(packaging);
            expect(contents).toStrictEqual(Weight.fromGrams(750));
        });
    });
});
```

Compare a complete value object in one assertion when it represents
one outcome. Here `toStrictEqual` checks the stored grams and the
runtime type. To test the behaviour of `equals` itself, call it directly.
Avoid bundling unrelated checks into an object to reduce the assertion count.

### Match the assertion to the contract

- **Exact values.** Compare numbers, booleans or text directly,
  as in `expect(accepted).toBe(true)`.
- **Approximate numbers.** Specify the precision, as in
  `expect(kilograms).toBeCloseTo(0.8, 6)`.
- **Equal contents.** Compare the values in an object or collection,
  as in `expect(deliveryDays).toEqual([1, 3])`.
- **Equal contents and type.** Check the runtime type as well with
  `expect(total).toStrictEqual(Weight.fromGrams(800))`.
- **Selected fields.** Check only the fields the caller needs,
  as in `expect(quote).toMatchObject({deliveryDays: 3})`.
- **No result.** Check for `null` explicitly with `expect(quote).toBeNull()`.
- **Exceptions.** Check the error type with
  `expect(() => Weight.fromGrams(0)).toThrow(RangeError)`.
  Check the message when its wording matters.

Use approximate comparisons only when the calculation permits a rounding
difference. Assert the exact decision at a threshold, even when the
underlying calculation uses floating-point arithmetic.

### Test boundaries and errors

Use individual tests for cases that explain different rules. For example,
preserving the original weight during addition and accepting a parcel
at the exact limit deserve separate tests.

Prefer `test.each` when cases exercise the same behaviour and only the
inputs and expected results vary. Keep a worked example or regression
in its own test when that makes the rule easier to follow. In either
form, make it easy to connect each input to its expected result and
identify a failing case by name.

This example shares the fixed limit and names the fields in each row.

```typescript
describe('Weight', () => {

    describe('When the weight limit is 800 g', () => {

        const limit = Weight.fromGrams(800);

        test.each([
            {grams: 799, fits: true},
            {grams: 800, fits: true},
            {grams: 801, fits: false}
        ])('Should return $fits for a parcel of $grams g', ({grams, fits}) => {
            const packedWeight = Weight.fromGrams(grams);
            const result = packedWeight.fitsWithin(limit);
            expect(result).toBe(fits);
        });
    });
});
```

Invalid weights fail during construction. Group them by factory and pass
a function to `expect` so Jest can catch the error and check its type.

```typescript
describe('Weight', () => {

    describe('When constructing a weight from grams', () => {

        const invalidWeights = [0, -1, 0.5, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1];

        test.each(invalidWeights)('Should reject %s g', grams => {
            expect(() => Weight.fromGrams(grams)).toThrow(RangeError);
        });
    });
});
```

For a large reference table, generate a named case for each range and
category. Check which endpoints belong to the range and what happens
just outside it. Derive expected values from an independent reference.
Keep a separate regression test for any boundary that needs an explanation.

### Test collaboration and side effects

**Results and calls.** When stopping early is part of the contract,
test the result, the calls that led to it and the calls that must never
happen separately. Use real domain values and small mocks that implement
the interface the subject needs.

For example, `firstQuote` asks carriers in priority order. These tests
check whether it stops at the first offer. Use the
[Weight class](#example-of-an-immutable-value) with this example.

```typescript
/**
 * A carrier's delivery estimate for a parcel.
 */
export interface Quote {
    readonly deliveryDays: number;
}

/**
 * Supplies a delivery estimate for a parcel of a given weight.
 */
export interface QuoteProvider {

    /**
     * Requests a delivery estimate for the packed parcel.
     *
     * @param weight the weight of the packed parcel.
     * @returns the carrier's offer, or null if it declines the parcel.
     */
    quote(weight: Weight): Quote | null;
}

/**
 * Stops at the first provider that offers delivery.
 *
 * @param providers the carriers in order of priority.
 * @param weight the weight of the packed parcel.
 * @returns the first offer, or null if no provider makes one.
 */
export function firstQuote(providers: readonly QuoteProvider[], weight: Weight): Quote | null {
    for (const provider of providers) {
        const offer = provider.quote(weight);
        if (offer !== null) {
            return offer;
        }
    }
    return null;
}

describe('firstQuote', () => {

    const weight = Weight.fromGrams(800);

    test('Should return null when no providers are available', () => {
        const result = firstQuote([], weight);
        expect(result).toBeNull();
    });

    describe('When requesting quotes from several providers', () => {

        describe('And the second provider makes the first offer', () => {

            const offer: Quote = {deliveryDays: 3};
            const first: QuoteProvider = {quote: jest.fn().mockReturnValue(null)};
            const second: QuoteProvider = {quote: jest.fn().mockReturnValue(offer)};
            const third: QuoteProvider = {quote: jest.fn().mockReturnValue({deliveryDays: 1})};
            const providers = [first, second, third];

            beforeEach(() => {
                jest.clearAllMocks();
            });

            test('Should return the first offer', () => {
                const result = firstQuote(providers, weight);
                expect(result).toStrictEqual(offer);
            });

            test('Should ask the first provider for a quote', () => {
                firstQuote(providers, weight);
                expect(first.quote).toHaveBeenCalledWith(weight);
            });

            test('Should ask the second provider for a quote', () => {
                firstQuote(providers, weight);
                expect(second.quote).toHaveBeenCalledWith(weight);
            });

            test('Should not ask the third provider for a quote', () => {
                firstQuote(providers, weight);
                expect(third.quote).not.toHaveBeenCalled();
            });
        });
    });
});
```

The third provider would deliver sooner, but asking for that quote
would break the rule to stop at the first offer. The last test catches
that extra request even if the function returns the correct result.
The call checks establish which providers received a request. If the
exact order matters, record the sequence and check it in its own test.

**Isolation.** Create fresh mutable state for each test. When tests
share Jest mocks, clear the call history in `beforeEach` with
`jest.clearAllMocks()`. This preserves mock implementations and queued
responses. Prefer fresh mocks when individual tests change their behaviour.

## Verify the change

- For immutable values, check that operations preserve the originals.
  For interchangeable implementations, run the same contract tests
  against each one.
- Test integrations where data crosses a boundary. Check both the
  returned result and any side effects, including actions that must
  never happen after a failure.
- Run the project's relevant checks. Review the diff for unrelated
  edits, changes to public contracts and documentation that needs
  updating.
