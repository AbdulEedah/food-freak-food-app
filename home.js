var foodItems = [
            { id: 1, name: 'Greek Salad', category: 'salad', price: 1499, rating: 4.5, description: 'Fresh salad with feta cheese, olives and vegetables', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop' },
            { id: 2, name: 'Veg Salad', category: 'salad', price: 1299, rating: 4.3, description: 'Healthy mixed vegetables with dressing', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
            { id: 3, name: 'Clover Salad', category: 'salad', price: 1599, rating: 4.6, description: 'Special salad with exotic ingredients', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop' },
            { id: 4, name: 'Chicken Salad', category: 'salad', price: 1899, rating: 4.7, description: 'Grilled chicken with fresh greens', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop' },
            { id: 5, name: 'Lasagna Rolls', category: 'rolls', price: 2199, rating: 4.8, description: 'Delicious lasagna rolls with cheese', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop' },
            { id: 6, name: 'Peri Peri Rolls', category: 'rolls', price: 1999, rating: 4.4, description: 'Spicy peri peri chicken rolls', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' },
            { id: 7, name: 'Chicken Rolls', category: 'rolls', price: 1799, rating: 4.5, description: 'Classic chicken rolls with sauce', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop' },
            { id: 8, name: 'Veg Rolls', category: 'rolls', price: 1599, rating: 4.2, description: 'Fresh vegetable rolls', image: 'https://images.unsplash.com/photo-1623341214825-9f4f38e9e785?w=400&h=300&fit=crop' },
            { id: 9, name: 'Ripple Ice Cream', category: 'desserts', price: 899, rating: 4.6, description: 'Creamy ripple ice cream', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop' },
            { id: 10, name: 'Fruit Ice Cream', category: 'desserts', price: 999, rating: 4.7, description: 'Fresh fruit ice cream', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop' },
            { id: 11, name: 'Jar Ice Cream', category: 'desserts', price: 1099, rating: 4.5, description: 'Ice cream served in a jar', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
            { id: 12, name: 'Vanilla Ice Cream', category: 'desserts', price: 799, rating: 4.8, description: 'Classic vanilla ice cream', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop' },
            { id: 13, name: 'Chicken Sandwich', category: 'sandwich', price: 1699, rating: 4.6, description: 'Grilled chicken sandwich', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop' },
            { id: 14, name: 'Vegan Sandwich', category: 'sandwich', price: 1499, rating: 4.3, description: 'Healthy vegan sandwich', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=300&fit=crop' },
            { id: 15, name: 'Grilled Sandwich', category: 'sandwich', price: 1599, rating: 4.7, description: 'Perfectly grilled sandwich', image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=400&h=300&fit=crop' },
            { id: 16, name: 'Bread Sandwich', category: 'sandwich', price: 1299, rating: 4.4, description: 'Classic bread sandwich', image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=300&fit=crop' },
            { id: 17, name: 'Cheese Pasta', category: 'pasta', price: 1899, rating: 4.8, description: 'Creamy cheese pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop' },
            { id: 18, name: 'Tomato Pasta', category: 'pasta', price: 1699, rating: 4.5, description: 'Classic tomato pasta', image: 'https://images.unsplash.com/photo-1621647428032-b6758e6b5f46?w=400&h=300&fit=crop' },
            { id: 19, name: 'Creamy Pasta', category: 'pasta', price: 1999, rating: 4.7, description: 'Rich and creamy pasta', image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=400&h=300&fit=crop' },
            { id: 20, name: 'Chicken Pasta', category: 'pasta', price: 2199, rating: 4.9, description: 'Pasta with grilled chicken', image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=300&fit=crop' }
        ];

        var cart = [];
        var favorites = [];

        function renderFoodItems() {
            var foodGrid = document.getElementById('foodGrid');
            foodGrid.innerHTML = '';

            foodItems.forEach(function(item) {
                var foodCard = document.createElement('div');
                foodCard.className = 'food-card';
                foodCard.innerHTML = '<div class="food-image-wrapper">' +
                    '<img src="' + item.image + '" alt="' + item.name + '" class="food-image">' +
                    '<button class="favorite-btn" data-id="' + item.id + '">' +
                    '<i class="fas fa-heart"></i>' +
                    '</button>' +
                    '</div>' +
                    '<div class="food-details">' +
                    '<div class="food-header">' +
                    '<h4 class="food-name">' + item.name + '</h4>' +
                    '<div class="rating">' +
                    '<i class="fas fa-star"></i>' +
                    '<span class="rating-value">' + item.rating + '</span>' +
                    '</div>' +
                    '</div>' +
                    '<p class="food-description">' + item.description + '</p>' +
                    '<div class="food-footer">' +
                    '<span class="food-price">₦' + item.price + '</span>' +
                    '<button class="add-to-cart-btn" data-id="' + item.id + '">Add to Cart</button>' +
                    '</div>' +
                    '</div>';
                foodGrid.appendChild(foodCard);
            });

            var addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
            addToCartBtns.forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    var itemId = parseInt(e.target.dataset.id);
                    addToCart(itemId);
                });
            });

            var favBtns = document.querySelectorAll('.favorite-btn');
            favBtns.forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    var itemId = parseInt(e.currentTarget.dataset.id);
                    toggleFavorite(itemId, e.currentTarget);
                });
            });
        }

        function addToCart(itemId) {
            var item = foodItems.find(function(i) {
                return i.id === itemId;
            });
            cart.push(item);
            updateCartCount();
        }

        function updateCartCount() {
            document.querySelector('.cart-count').textContent = cart.length;
        }

        function toggleFavorite(itemId, btn) {
            var index = favorites.indexOf(itemId);
            if (index > -1) {
                favorites.splice(index, 1);
                btn.classList.remove('active');
            } else {
                favorites.push(itemId);
                btn.classList.add('active');
            }
        }

        document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
            document.querySelector('.mobile-menu').classList.toggle('active');
            var icon = document.querySelector('.mobile-menu-btn i');
            if (icon.className.includes('fa-bars')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });

        renderFoodItems();