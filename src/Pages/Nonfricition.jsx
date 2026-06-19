import React from "react";
import Book from "../componets/Book";

function Nonfricition({ setCartCount, setTotalPrice, setWishlistCount }) {
  return (
    <div>
      <h2>Non-Fiction</h2>

      <p className="caption">
        <q>
          Non-fiction books are based on real events, real people, and true
          stories that educate, inspire, and provide knowledge about the world
        </q>
      </p>

      <div className="app">
        <Book
          imgsrc="https://m.media-amazon.com/images/I/91IYorTZMrL._AC_UF1000,1000_QL80_.jpg"
          name="The Diary of a Young Girl"
          writer="Anne Frank"
          price={399}
          read="https://mrparratore.weebly.com/uploads/1/1/0/0/110095453/anne_frank_-_the_diary_of_a_young_girl_book_website.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://m.media-amazon.com/images/I/61mFMx7wAgL._AC_UF350,350_QL50_.jpg"
          name="A Little History of the World"
          writer="Ernst Gombrich"
          price={299}
          read="https://fdvn.vn/wp-content/uploads/2020/02/luu-ban-nhap-tu-dong-4-2.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://m.media-amazon.com/images/I/71sl3hbS0IL._AC_UF350,350_QL50_.jpg"
          name="What Do You Do With A Problem?"
          writer="Kobi Yamada"
          price={349}
          read="https://live-inspired.com/asset/61282e67d4382?srsltid=AfmBOopxhcGCWQGDGmuPaNYjDAEHop8C-aXvGrHeCY_jxUSnkmIwAL_S"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://m.media-amazon.com/images/I/81VBcKeHxLL._AC_UF1000,1000_QL80_.jpg"
          name="The Success Principles for Teens"
          writer="Jack Canfield"
          price={450}
          read="https://books.google.gg/books?id=X52jAgAAQBAJ&printsec=frontcover#v=onepage&q&f=false"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />
      </div>
    </div>
  );
}

export default Nonfricition;
