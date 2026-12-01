# Card Game Engine Optional Lab: Checklist

> **The goal:** model a deck of cards with enums and classes, override `equals()` and `hashCode()`, then use your classes to play a game of War.

## Step 1: Get Set Up

- [ ] Review the [Objects in Java Notes](#Data-Structures-and-Algorithms/Objects-in-Java-Notes) and the [Object-Oriented Programming Principles Notes](#Data-Structures-and-Algorithms/Object-Oriented-Programming-Principles-Notes).
- [ ] Create a new Java project in IntelliJ and share it on GitHub, like you did in the [Object Review Lab](#Data-Structures-and-Algorithms/Object-Review-Lab).
- [ ] Create a `Main` class with a `main` method. You'll test each piece here as you go.

## Step 2: The Suit Enum

An enum lists every possible value. Enum values can have instance variables, a constructor, and methods, just like a class:

```java
public enum Planet {
    MERCURY(0.38), EARTH(1.0), JUPITER(2.53);

    private final double gravity;

    Planet(double gravity) {
        this.gravity = gravity;
    }

    public double getGravity() {
        return gravity;
    }
}
```

- [ ] Create a `Suit` enum with the values `HEARTS`, `DIAMONDS`, `CLUBS`, and `SPADES`.
- [ ] Give each suit a `String symbol`: `"♥"`, `"♦"`, `"♣"`, or `"♠"`.
- [ ] Write `getSymbol()`.
- [ ] Write `isRed()`. It returns `true` for hearts and diamonds.
- [ ] Test it in `Main`: `Suit.HEARTS.isRed()` should be `true`, and `Suit.SPADES.isRed()` should be `false`.

## Step 3: The Rank Enum

- [ ] Create a `Rank` enum with the values `TWO` through `TEN`, then `JACK`, `QUEEN`, `KING`, and `ACE`.
- [ ] Give each rank an `int value`, from `2` for `TWO` up to `14` for `ACE`.
- [ ] Give each rank a `String label`: `"2"` through `"10"`, then `"J"`, `"Q"`, `"K"`, `"A"`.
- [ ] Write `getValue()` and `getLabel()`.
- [ ] Test it: `Rank.ACE.getValue()` should be `14`.

## Step 4: The Card Class

- [ ] Create a `Card` class that implements `Comparable<Card>`.
- [ ] Give it a `Rank rank` and a `Suit suit`, both `final`.
- [ ] Write the constructor, `getRank()`, and `getSuit()`.
- [ ] Write `toString()`. It returns the label and symbol, like `"A♠"` or `"10♥"`.
- [ ] Write `equals(Object other)`. Two cards are equal if they have the same rank and suit.
- [ ] Put `@Override` above `equals()`, so Java tells you if the header is wrong.
- [ ] Write `hashCode()`. Two equal cards must return the same number.
- [ ] Write `compareTo(Card other)`. Compare ranks only, not suits.
- [ ] Test it with the table below.

| Code | Expected result |
| --- | --- |
| `new Card(Rank.ACE, Suit.SPADES).toString()` | `"A♠"` |
| `new Card(Rank.TEN, Suit.HEARTS).toString()` | `"10♥"` |
| `new Card(Rank.ACE, Suit.SPADES).equals(new Card(Rank.ACE, Suit.SPADES))` | `true` |
| `new Card(Rank.ACE, Suit.SPADES) == new Card(Rank.ACE, Suit.SPADES)` | `false` |
| Two equal cards' `hashCode()` | the same number |
| King of clubs `compareTo` two of hearts | a positive number |
| Five of clubs `compareTo` five of hearts | `0` |

<details>
<summary>Stuck on equals()?</summary>

The parameter is an `Object`, not a `Card`. Check that `other` really is a `Card` before you look at its rank and suit.

</details>

<details>
<summary>Stuck on hashCode()?</summary>

`Objects.hash()`, from `java.util`, combines any values into one hash code. Use the same instance variables that `equals()` compares.

</details>

## Step 5: The Deck Class

- [ ] Create a `Deck` class with an `ArrayList<Card> cards`.
- [ ] Write the constructor. It makes a full deck of 52 cards: one of every rank in every suit.
- [ ] Write `shuffle()` yourself, without `Collections.shuffle()`.
- [ ] Write `deal()`. It removes and returns the top card, and throws an `IllegalStateException` if the deck is empty.
- [ ] Write `size()` and `isEmpty()`.
- [ ] Test it with the table below.

| Test | Expected result |
| --- | --- |
| `new Deck().size()` | `52` |
| `deal()` once from a new deck, then `size()` | `51` |
| Deal all 52 cards into a `HashSet<Card>`, then `size()` | `52` (no duplicates) |
| `deal()` from an empty deck | throws `IllegalStateException` |

<details>
<summary>Stuck on shuffle()?</summary>

One way: go through the deck from the back to the front, and swap each card with a random card at or before it.

</details>

<details>
<summary>The HashSet test fails?</summary>

A `HashSet` uses `hashCode()` to find where a card goes, then `equals()` to check for duplicates. Both have to be right. Check that `equals()` takes an `Object`.

</details>

## Step 6: Play War

- [ ] Create a `War` class.
- [ ] Shuffle a deck and deal it out one card at a time, so each player has a pile of 26 cards.
- [ ] Each round, both players flip the card at the **front** of their pile.
- [ ] The higher rank wins, and the winner puts **both** cards at the **back** of their pile.
- [ ] On a tie, each player puts their own card at the back of their own pile.
- [ ] Print each round, like `Round 12: K♣ beats 7♥. Player 1 has 30 cards.`
- [ ] End the game when one player has all 52 cards. After 1,000 rounds, the player with more cards wins.
- [ ] Play a few games and check that the card counts always add up to 52.
- [ ] Commit and push your code to GitHub.

> If the suit symbols show up as `?` in your console, use letters like `"S"` and `"H"` instead.

## Step 7: ✋ Check In

- [ ] Show your instructor your GitHub repository and a game of War running.
- [ ] Answer the reflection questions, written or in person:
    - [ ] Why is an enum a better choice for suits and ranks than a `String` like `"hearts"` or an `int` like `2`?
    - [ ] Why does `==` return `false` for two cards with the same rank and suit, while `equals()` returns `true`?
    - [ ] What would go wrong in a `HashSet<Card>` if you overrode `equals()` but forgot to override `hashCode()`?
    - [ ] Each player's pile in War takes cards from the front and adds them at the back. What data structure does that remind you of?

## Extensions (Optional)

- [ ] Add the real tie rule: on a tie, each player puts three cards face down and flips a fourth. The higher fourth card wins all ten cards.
- [ ] Build a second game, like Blackjack or Go Fish, with the same `Card` and `Deck` classes. You shouldn't have to change them.
- [ ] Add a `Hand` class that sorts its cards with `Collections.sort()`, using your `compareTo()`.
