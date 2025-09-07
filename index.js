
var images = [
      "https://b.zmtcdn.com/data/pictures/7/19258257/5c748b841588a5aedd8815241642975c.jpg?fit=around|960:500&crop=960:500;*,*",
      "https://everythingjerseycity.com/wp-content/uploads/2019/09/International-Cuisines.jpg",
      "https://thumbs.dreamstime.com/b/delicious-crispy-fried-chicken-burger-exploding-wooden-table-delicious-crispy-fried-chicken-burger-exploding-ingredients-329020494.jpg",
      "https://images.stockcake.com/public/3/0/6/30627924-3db7-46ef-8287-0132737bcd43_large/cheesy-pizza-slice-stockcake.jpg",
      "https://media.istockphoto.com/id/1352474720/photo/fresh-paneer-roll-with-fresh-tomatos-salad-cheese-and-onions-isolated-on-bright-blue.jpg?s=612x612&w=0&k=20&c=QK9_TYlJnJWTIV__nJ0oxik6Mc9q37gKtQCLPrBY514=",
      "https://i.ytimg.com/vi/h2dYNypLgDM/sddefault.jpg?v=60c3798e",
      "https://i.pinimg.com/originals/41/ef/71/41ef711f8698495c4a7a1f7d3029cdd5.gif"
    ];

    var currentIndex = 0;

    function changeImage(element, index) {
      var mainImage = document.getElementById("mainImage");
      currentIndex = index;

      // Animation reset
      mainImage.classList.remove("show");
      setTimeout(function() {
        mainImage.src = images[currentIndex];
        mainImage.classList.add("show");
      }, 100);

      // Update active thumbnail
      var thumbs = document.querySelectorAll(".thumb-img");
      for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.remove("active-thumb");
      }
      element.classList.add("active-thumb");
    }

    function nextImage() {
      currentIndex = (currentIndex + 1) % images.length;
      updateMainImage();
    }

    function prevImage() {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateMainImage();
    }

    function updateMainImage() {
      var mainImage = document.getElementById("mainImage");
      mainImage.classList.remove("show");
      setTimeout(function() {
        mainImage.src = images[currentIndex];
        mainImage.classList.add("show");
      }, 100);

      var thumbs = document.querySelectorAll(".thumb-img");
      for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.remove("active-thumb");
      }
      thumbs[currentIndex].classList.add("active-thumb");
    }  