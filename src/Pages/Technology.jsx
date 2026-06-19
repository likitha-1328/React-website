import React from "react";
import Book from "../componets/Book";

function Technology({ setCartCount, setTotalPrice,setWishlistCount}) {
  return (
    <div>
      <h2>Technology</h2>

      <p className="caption">
        <q>
          Technology books explain algorithms, networks, databases, and
          mathematical foundations that power computer science and modern
          computing.
        </q>
      </p>

      <div className="app">
        <Book
          imgsrc="https://archive.org/services/img/introductiontoal0000unse_k1q6/full/pct:200/0/default.jpg"
          name="Introduction to Algorithms"
          writer="Thomas H. Cormen, Charles E. Leiserson, Ronald Rivest, Clifford Stein"
          price={599}
          read="https://archive.org/details/introductiontoal0000unse_k1q6/page/n7/mode/1up"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqmX_8lOWAIz9X63vmLwAIL6tiVVlHrFAzUQ&s"
          name="Computer Networking"
          writer="Jim Kurose, Keith W. Ross"
          price={499}
          read="https://www.kwcsangli.in/uploads/Computer_Networking_A_Top-Down_Approach_Ross.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://www.ajayonlinestall.com/wp-content/uploads/2026/01/9789390727506-1.jpg"
          name="Database System Concepts"
          writer="Abraham Silberschatz, Henry F. Korth, S. Sudarshan"
          price={549}
          read="https://www.mpgcamb.com/wp-content/uploads/2024/12/Abraham-Silberschatz-Henry-F.-Korth-S.-Sudarshan-Database-System-Concepts-McGraw-Hill-Education-2019.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />

        <Book
          imgsrc="https://covers.openlibrary.org/b/id/15114361-L.jpg"
          name="Discrete Mathematics and Its Applications"
          writer="Kenneth H. Rosen"
          price={399}
          read="https://faculty.ksu.edu.sa/sites/default/files/rosen_discrete_mathematics_and_its_applications_7th_edition.pdf"
          setCartCount={setCartCount}
          setTotalPrice={setTotalPrice}
          setWishlistCount={setWishlistCount}
        />
      </div>
    </div>
  );
}

export default Technology;

