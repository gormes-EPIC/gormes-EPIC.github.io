# Card Game Engine Optional Lab

## Objective

1. Use **enums** with fields and methods to model a deck of cards.
2. Override `equals()` and `hashCode()` so two objects with the same data count as equal.
3. Use your classes to build a playable card game.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| enum | A special class with a fixed set of values, like the four suits. Each value is an object. |
| `equals()` | A method that decides if two objects hold the same data. By default, it acts like `==`. |
| `hashCode()` | A method that turns an object into a number. Objects that are `equals()` must have the same hash code. |
| `Comparable` | An interface that lets objects be compared with `compareTo()`, so they can be sorted |
| shuffle | Put the items of a list in a random order |

## Your Task

You will build the pieces that any card game needs, then use them to play the card game **War**.

Following the steps below, you will create the following:

1. A [`Suit` enum](#suit)
2. A [`Rank` enum](#rank)
3. A [`Card` class](#card)
4. A [`Deck` class](#deck)
5. A [`War` class](#war) that plays a game between two players
6. A [`Main` class](#test) that tests your classes

Test each class as soon as you write it.

### <a id="suit"></a>Step 1: The `Suit` Enum

An enum lists every possible value. Enum values can also have instance variables, a constructor, and methods, just like a class:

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

`Planet.JUPITER.getGravity()` returns `2.53`.

Create a `Suit` enum with the values `HEARTS`, `DIAMONDS`, `CLUBS`, and `SPADES`.

| Instance Variable | Description |
| --- | --- |
| `String symbol` | The suit's symbol: `"♥"`, `"♦"`, `"♣"`, or `"♠"` |

| Method | What it does |
| --- | --- |
| `String getSymbol()` | Returns the suit's symbol. |
| `boolean isRed()` | Returns `true` for hearts and diamonds, `false` for clubs and spades. |

### <a id="rank"></a>Step 2: The `Rank` Enum

Create a `Rank` enum with the values `TWO` through `TEN`, then `JACK`, `QUEEN`, `KING`, and `ACE`.

| Instance Variable | Description |
| --- | --- |
| `int value` | The rank's value, from `2` for `TWO` up to `14` for `ACE` |
| `String label` | What it looks like on a card: `"2"` through `"10"`, then `"J"`, `"Q"`, `"K"`, `"A"` |

| Method | What it does |
| --- | --- |
| `int getValue()` | Returns the rank's value. |
| `String getLabel()` | Returns the rank's label. |

> `Rank.values()` returns an array of every rank, in order. You'll want it in Step 4.

### <a id="card"></a>Step 3: The `Card` Class

`Card` implements `Comparable<Card>`.

| Instance Variable | Description |
| --- | --- |
| `Rank rank` | The card's rank |
| `Suit suit` | The card's suit |

Make both instance variables `final`. A card never changes once it's made.

| Method | What it does |
| --- | --- |
| `Card(Rank rank, Suit suit)` | Makes a card. |
| `Rank getRank()` | Returns the rank. |
| `Suit getSuit()` | Returns the suit. |
| `String toString()` | Returns the label and the symbol, like `"A♠"` or `"10♥"`. |
| `boolean equals(Object other)` | Returns `true` if `other` is a `Card` with the same rank and suit. |
| `int hashCode()` | Returns the same number for any two equal cards. |
| `int compareTo(Card other)` | Returns a positive number if this card's rank is higher, a negative number if it's lower, and `0` if the ranks match. Suits don't matter. |

> Notice that `equals()` takes an `Object`, not a `Card`. That's what actually **overrides** Java's `equals()`. Put `@Override` above it, and Java will tell you if you got the header wrong.

<details>
<summary>Stuck on hashCode()?</summary>

`Objects.hash()`, from `java.util`, combines any values into one hash code:

```java
return Objects.hash(name, age);
```

Use the same instance variables that `equals()` compares.

</details>

### <a id="deck"></a>Step 4: The `Deck` Class

| Instance Variable | Description |
| --- | --- |
| `ArrayList<Card> cards` | The cards still in the deck |

| Method | What it does |
| --- | --- |
| `Deck()` | Makes a full deck of 52 cards: one of every rank in every suit. |
| `void shuffle()` | Puts the cards in a random order. |
| `Card deal()` | Removes and returns the top card. Throws an `IllegalStateException` if the deck is empty. |
| `int size()` | Returns the number of cards left. |
| `boolean isEmpty()` | Returns `true` if there are no cards left, `false` otherwise. |

Write `shuffle()` yourself. Don't use `Collections.shuffle()`. One way: go through the deck from the back to the front, and swap each card with a random card at or before it.

### <a id="war"></a>Step 5: Play War

In a `War` class, play a game of War between two players:

1. Shuffle a deck and deal it out, one card at a time, until each player has a pile of 26 cards. An `ArrayList` works well for each pile.
2. Each round, both players flip the card at the **front** of their pile.
3. The higher rank wins. The winner puts **both** cards at the **back** of their pile.
4. If the ranks match, each player puts their own card at the back of their own pile.
5. Print each round, like `Round 12: K♣ beats 7♥. Player 1 has 30 cards.`
6. The first player to collect all 52 cards wins. If no one wins after 1,000 rounds, the player with more cards wins.

### <a id="test"></a>Step 6: Test Your Classes

In a `Main` class, test your classes. For example:

| Code | Expected result |
| --- | --- |
| `new Card(Rank.ACE, Suit.SPADES).toString()` | `"A♠"` |
| `new Card(Rank.TEN, Suit.HEARTS).toString()` | `"10♥"` |
| `Rank.ACE.getValue()` | `14` |
| `Suit.HEARTS.isRed()` | `true` |
| `new Card(Rank.ACE, Suit.SPADES).equals(new Card(Rank.ACE, Suit.SPADES))` | `true` |
| `new Card(Rank.ACE, Suit.SPADES) == new Card(Rank.ACE, Suit.SPADES)` | `false` |
| Two equal cards' `hashCode()` | the same number |
| King of clubs `compareTo` two of hearts | a positive number |
| Five of clubs `compareTo` five of hearts | `0` |
| `new Deck().size()` | `52` |
| `deal()` once from a new deck, then `size()` | `51` |
| Deal all 52 cards into a `HashSet<Card>`, then `size()` | `52` (no duplicates) |
| `deal()` from an empty deck | throws `IllegalStateException` |

> The `HashSet` test only works if `equals()` and `hashCode()` are both right. A `HashSet` uses `hashCode()` to find where a card goes, then `equals()` to check for duplicates.

## Tips, Tricks, and Resources
- [Enums (W3 Schools)](https://www.w3schools.com/java/java_enums.asp)
- [Rules of War](https://bicyclecards.com/how-to-play/war)
- If the suit symbols show up as `?` in your console, use letters like `"S"` and `"H"` instead.

## Extensions
1. Add the real tie rule to War: when the ranks match, each player puts three cards face down and flips a fourth. The higher fourth card wins all ten cards.
2. Build a second game, like Blackjack or Go Fish, using the same `Card` and `Deck` classes. You shouldn't have to change them.
3. Add a `Hand` class that can sort its cards with `Collections.sort()`, using your `compareTo()`.

## Reflection Questions
1. Why is an enum a better choice for suits and ranks than a `String` like `"hearts"` or an `int` like `2`?
2. Why does `==` return `false` for two cards with the same rank and suit, while `equals()` returns `true`?
3. What would go wrong in a `HashSet<Card>` if you overrode `equals()` but forgot to override `hashCode()`?
4. Each player's pile in War takes cards from the front and adds them at the back. What data structure does that remind you of?

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
