
import { useState } from "react";
import "./App.css";
import Book from "./componets/Book";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./componets/Navbar";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
const [wishlistCount, setWishlistCount] = useState(0);

  return (
    <div>
      <BrowserRouter>

      {/* Header */}
      <header className="header">
        <h1>📚 Online Book Store</h1>
        <p>Discover, Read & Buy Your Favorite Books</p>
     


      {/* Cart Summary */}
      <div className="cart-summary">
        <h2>🛒 Cart Items: {cartCount}</h2>
        <h2>💰 Total Price: ₹{totalPrice}</h2>
        <h2>❤️ Wishlist: {wishlistCount}</h2>
      </div>
       </header>
       
       <Navbar setCartCount={setCartCount} setTotalPrice={setTotalPrice}  setWishlistCount={setWishlistCount}  />

     </BrowserRouter>

       <div className="app">
        <Book
          imgsrc="https://covers.openlibrary.org/b/id/8231996-L.jpg"
          name="Harry Potter"
          writer="J.K. Rowling"
          price={499}
          read="https://kvongcmehsanalibrary.wordpress.com/wp-content/uploads/2021/07/harrypotter.pdf"
          setCartCount={setCartCount}
           setTotalPrice={setTotalPrice}
           setWishlistCount={setWishlistCount}
        />

      <Book
          imgsrc="https://covers.openlibrary.org/b/id/8228691-L.jpg"
          name="The Alchemist"
          writer="Paulo Coelho"
          price={399}
          read="https://icrrd.com/public/media/15-05-2021-084550The-Alchemist-Paulo-Coelho.pdf"
          setCartCount={setCartCount}
           setTotalPrice={setTotalPrice}
           setWishlistCount={setWishlistCount}
        />

        {/* Add setCartCount={setCartCount} to all remaining Book components */}

       

     <Book 
        imgsrc="https://covers.openlibrary.org/b/id/8281996-L.jpg"  
        name="Wings of Fire" 
        writer="A.P.J Abdul Kalam" 
        price={299}
        read="https://ati.dae.gov.in/ati12052021_8.pdf" 
        setCartCount={setCartCount}
         setTotalPrice={setTotalPrice}
         setWishlistCount={setWishlistCount}
      />

       <Book 
        imgsrc="https://m.media-amazon.com/images/I/71F4+7rk2eL._UF350,350_QL80_.jpg"  
        name="Atomic Habits" 
        writer="James Clear" 
        price={599}
        read="https://dn790007.ca.archive.org/0/items/atomic-habits-pdfdrive/Atomic%20habits%20%28%20PDFDrive%20%29.pdf" 
        setCartCount={setCartCount}
         setTotalPrice={setTotalPrice}
         setWishlistCount={setWishlistCount}
      />

      <Book 
        imgsrc="https://www.libertybooks.com/image/cache/catalog/9780857197689-626x974.jpg?q6"  
        name="The Psychology of Money" 
        writer="Morgan Housel" 
        price={549}
        read="https://tiue.uz/wp-content/uploads/2024/02/The-Psychology-of-Money-Morgan-Housel.pdf" 
        setCartCount={setCartCount}
         setTotalPrice={setTotalPrice}
         setWishlistCount={setWishlistCount}
      />

       <Book 
        imgsrc="https://upload.wikimedia.org/wikipedia/en/c/c1/Thinking%2C_Fast_and_Slow.jpg"  
        name="Thinking, Fast and Slow" 
        writer="Daniel Kahneman" 
        price={699}
        read="https://mlsu.ac.in/econtents/2950_Daniel%20Kahneman%20-%20Thinking,%20Fast%20and%20Slow%20(2013).pdf" 
        setCartCount={setCartCount}
         setTotalPrice={setTotalPrice}
         setWishlistCount={setWishlistCount}
      />

      <Book 
        imgsrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4EuGrDb6PPgc3HVjOUJNaYj7HlwI3ouNApg&sg"  
        name="Rich Dad Poor Dad" 
        writer="Robert Kiyosaki & Sharon Lechter" 
        price={449}
        read="https://dn721905.ca.archive.org/0/items/rich-dad-poor-dad_bongotweet/rich-dad-poor-dad.pdf" 
        setCartCount={setCartCount}
         setTotalPrice={setTotalPrice}
         setWishlistCount={setWishlistCount}
      />
      </div>
</div>
   
  );
}

export default App;
