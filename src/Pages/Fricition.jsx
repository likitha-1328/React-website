import React from "react";
import Book from "../componets/Book";

function Fricition({ setCartCount, setTotalPrice, setWishlistCount }) {
  return (
    <div>
      <h2>Fiction</h2>

      <p className="caption">
        <q>
          Fiction books tell imaginative and creative stories that transport
          readers to new worlds filled with adventure, emotions, and
          unforgettable characters.
        </q>
      </p>

      <div className="app">
        <Book
          imgsrc="https://upload.wikimedia.org/wikipedia/en/0/05/Littleprince.JPG"
          name="The Little Prince"
          writer="Antoine de Saint-Exupéry"
          price={399}
          read="https://blogs.ubc.ca/edcp508/files/2016/02/TheLittlePrince.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
           setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://upload.wikimedia.org/wikipedia/en/thumb/f/fe/CharlotteWeb.png/250px-CharlotteWeb.png"
          name="Charlotte's Web"
          writer="E. B. White"
          price={299}
          read="https://cleveracademy.vn/wp-content/uploads/2016/10/Charlotte_s_Web_.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
           setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://upload.wikimedia.org/wikipedia/en/thumb/2/20/The_One_and_Only_Ivan_cover.jpg/250px-The_One_and_Only_Ivan_cover.jpg"
          name="The One and Only Ivan"
          writer="Katherine Applegate"
          price={349}
          read="https://mrallenhms.weebly.com/uploads/6/5/9/0/65907631/katherine_applegate_-_the_one_and_only_ivan_1.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
           setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://i.ebayimg.com/images/g/94EAAeSwBYJpNzQn/s-l400.jpg"
          name="Wonder"
          writer="R. J. Palacio"
          price={450}
          read="https://www.capgeox.org/uploads/1/3/1/9/131934518/wonder.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
           setWishlistCount={setWishlistCount}
        />
      </div>
    </div>
  );
}

export default Fricition;


