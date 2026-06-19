import React from "react";
import Book from "../componets/Book";

function Academic({ setCartCount, setTotalPrice, setWishlistCount}) {
  return (
    <div>
      <h2>Academic</h2>

      <p className="caption">
        <q>
          Academic books provide structured knowledge, theories, and references
          that help students and professionals deepen their understanding of
          subjects across science, mathematics, and humanities.
        </q>
      </p>

      <div className="app">
        <Book
          imgsrc="https://covers.openlibrary.org/b/id/8235116-L.jpg"
          name="Fundamentals of Physics"
          writer="David Halliday, Robert Resnick, Jearl Walker"
          price={599}
          read="https://archive.org/details/FundamentalsOfPhysicsExtended9thEditionHallidayResnickWalker"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://covers.openlibrary.org/b/id/240726-L.jpg"
          name="Principles of Economics"
          writer="N. Gregory Mankiw"
          price={499}
          read="https://archive.org/details/principles-of-economics-mankiw"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://covers.openlibrary.org/b/id/240727-L.jpg"
          name="Linear Algebra Done Right"
          writer="Sheldon Axler"
          price={449}
          read="https://archive.org/details/linear-algebra-done-right-3rd-edition"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://covers.openlibrary.org/b/id/240728-L.jpg"
          name="Psychology"
          writer="David G. Myers"
          price={399}
          read="https://archive.org/details/psychology-10th-edition-myers"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />
      </div>
    </div>
  );
}

export default Academic;
