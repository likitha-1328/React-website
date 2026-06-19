import React from "react";
import Book from "../componets/Book";

function Other({ setCartCount, setTotalPrice, setWishlistCount}) {
  return (
    <div>
      <h2>Kids Fairy Tales & Stories</h2>

      <p className="caption">
        <q>
          Fairy tales and children’s classics bring magical adventures,
          unforgettable characters, and life lessons that delight young readers.
        </q>
      </p>

      <div className="app">
        <Book
          imgsrc="https://www.google.com/imgres?q=grimm%27s%20fairy%20tales&imgurl=https%3A%2F%2Fwww.hachettebookgroup.com%2Fwp-content%2Fuploads%2F2026%2F05%2F9781454962076.jpg%3Fw%3D640&imgrefurl=https%3A%2F%2Fwww.hachettebookgroup.com%2Ftitles%2Fgrimm-brothers%2Fgrimms-fairy-tales%2F9781454962076%2F&docid=DxHSke9u6bfaWM&tbnid=6HGeDCP3FexBZM&vet=12ahUKEwiugcqw8feUAxWj-TgGHZg-MXAQnPAOegQIGBAB..i&w=640&h=974&hcb=2&ved=2ahUKEwiugcqw8feUAxWj-TgGHZg-MXAQnPAOegQIGBAB"
          name="Grimm's Fairy Tales"
          writer="Brothers Grimm"
          price={299}
          read="https://archive.org/details/grimms-fairy-tales"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://upload.wikimedia.org/wikipedia/commons/4/4f/Hans_Christian_Andersen_-_Fairy_Tales.jpg"
          name="Hans Christian Andersen's Fairy Tales"
          writer="Hans Christian Andersen"
          price={249}
          read="https://archive.org/details/fairy-tales-hans-christian-andersen"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://upload.wikimedia.org/wikipedia/en/0/0b/Alice_in_Wonderland_cover_1865.jpg"
          name="Alice's Adventures in Wonderland"
          writer="Lewis Carroll"
          price={349}
          read="https://archive.org/details/alices-adventures-in-wonderland-1865"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://upload.wikimedia.org/wikipedia/en/7/7e/Peter_Pan_1915_cover.jpg"
          name="Peter Pan"
          writer="J. M. Barrie"
          price={299}
          read="https://archive.org/details/peter-pan-jm-barrie"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />
      </div>
    </div>
  );
}

export default Other;
