let searchForm=document.querySelector('.search-form');
document.querySelector('#search-btn').onclick = () =>
    {
        searchForm.classList.toggle('active');
        
                        shoppingcart.classList.remove('active');
                        loginform.classList.remove('active');
                        navbar.classList.remove('active');
                    }
    
    let shoppingcart=document.querySelector('.shopping-cart');
    document.querySelector('#cart-btn').onclick = () =>
        {
            shoppingcart.classList.toggle('active');
            searchForm.classList.remove('active');
            loginform.classList.remove('active');
            navbar.classList.remove('active');
        }
        let loginForm=document.querySelector('.login-form');
        document.querySelector('#login-btn').onclick = () =>
            {
                loginform.classList.toggle('active');
                searchform.classList.remove('active');
            loginform.classList.remove('active');
            navbar.classList.remove('active');
        }
            
            let navbar=document.querySelector('.navbar');
            document.querySelector('#menu-btn').onclick = () =>
                {
                    navbar.classList.toggle('active');
                    searchForm.classList.remove('active');
                    shoppingcart.classList.remove('active');
                    loginform.classList.remove('active');
                }
                window.onscroll= () =>
                    {  searchForm.classList.remove('active');
                        shoppingcart.classList.remove('active');
                        loginform.classList.remove('active');
                        navbar.classList.remove('active');
                    }
                     


                    var swiper = new Swiper(".product-slider", {
                        slidesPerView: 1,
                        spaceBetween: 10,
                        pagination: {
                          el: ".swiper-pagination",
                          clickable: true,
                        },
                        breakpoints: {
                          640: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                          },
                          768: {
                            slidesPerView: 4,
                            spaceBetween: 40,
                          },
                          1024: {
                            slidesPerView: 5,
                            spaceBetween: 50,
                          },
                        },
                      });