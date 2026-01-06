document.addEventListener('DOMContentLoaded', async () => {
              const CLIENT_ID = "230786fe93895c73cbc431a0d2e00b0f63961bb3a41725648ecc35f0ccf29c95";
              const REDIRECT_URI = "http://127.0.0.1:5500/Home.html";
              const CLIENT_SECRET = "c43c6e9c56626d686984b70baaa00f4f0e332e4aae45c34e31734b1cfead3ee6";
              const urlParams = new URLSearchParams(window.location.search);
              const authCode = urlParams.get('code');

              if (authCode) {
                            await performSignIn(authCode);
              } else {
                            const token = localStorage.getItem('simkl_token');
                            if (token) {
                                          // Ensure these functions are defined in your code
                                          fetchMovies(token);
                                          fetchAllTvShows(token);
                                          fetchNewAndPopular(token);
                                          fetchMyList(token);
                                          fetchCollections(token);
                                          fetchPremieres(token);
                                          fetchTrending(token);
                                          fetchContinueWatching(token);
                                          fetchGenres(token);
                                          fetchWatchlist(token);
                            } else {
                                          console.log('User not logged in');
                            }
              }

              async function performSignIn(authCode) {
                            try {
                                          const response = await fetch('https://api.simkl.com/oauth/token', {
                                                        method: 'POST',
                                                        headers: {
                                                                      'Content-Type': 'application/json',
                                                        },
                                                        body: JSON.stringify({
                                                                      grant_type: 'authorization_code',
                                                                      client_id: CLIENT_ID,
                                                                      client_secret: CLIENT_SECRET,
                                                                      code: authCode,
                                                                      redirect_uri: REDIRECT_URI,
                                                        }),
                                          });

                                          const data = await response.json();
                                          console.log(data);
                                          if (response.ok) {
                                                        localStorage.setItem('simkl_token', data.access_token);

                                                        window.history.replaceState({},
                                                                      document.title,
                                                                      window.location.pathname

                                                        )

                                                        fetchMovies(data.access_token);

                                          }

                            } catch (error) {
                                          console.error('Login failed', error)
                            }
                            // Add sign-in logic here
              }


              async function fetchMovies(token) {
                            try {
                                          const response = await fetch('https://api.simkl.com/movies/trending', {
                                                        headers: {
                                                                      'Content-Type': 'application/json',
                                                                      'Authorization': `Bearer ${token}`,
                                                                      'simkl-api-key': CLIENT_ID
                                                        },
                                          });
                                          const data = await response.json();
                                          renderMovies(data);
                            } catch (error) {
                                          console.error('Failed to fetch movies', error);
                            }
              }

              async function fetchContinueWatching(token) {
                            try {
                                          const response = await fetch('https://api.simkl.com/sync/playback', {
                                                        headers: {
                                                                      'Content-Type': 'application/json',
                                                                      'Authorization': `Bearer ${token}`,
                                                                      'simkl-api-key': CLIENT_ID
                                                        },
                                          });
                                          const data = await response.json();

                                          const allContinueWatching = data.filter(item => item.type === 'movie' || item.type === 'series');
                                          renderContinueWatching(allContinueWatching);
                            } catch (error) {
                                          console.error('Failed to fetch continue watching', error);
                            }
              }

              async function fetchAllTvShows(token) {
                            try {
                                          const response = await fetch(`https://api.simkl.com/tv/best/filter?&client_id=${CLIENT_ID}`, {
                                                        headers: {
                                                                      'Content-Type': 'application/json',
                                                                      'Authorization': `Bearer ${token}`,
                                                                      'simkl-api-key': CLIENT_ID
                                                        },
                                          });
                                          const data = await response.json();
                                          renderTvShows(data);
                            } catch (error) {
                                          console.error('Failed to fetch TV shows', error);
                            }
              }

              async function fetchPremieres(token) {
                            try {
                                          const response = await fetch(`https://api.simkl.com/tv/movies/trending/interval?client_id=${CLIENT_ID}`,
                                                        {
                                                                      headers: {
                                                                                    'Content-Type': 'application/json',
                                                                                    'Authorization': `Bearer ${token}`,
                                                                                    'simkl-api-key': CLIENT_ID
                                                                      },
                                                        }
                                          )

                                          const data = await response.json()
                                          console.log('Premieres Data:', data); // Debug log
                                          renderPremieres(data);
                            } catch (error) {
                                          console.error('Failed to fetch premieres', error);
                            }
              }




              function renderTvShows(shows) {
                            const container = document.getElementById('tv-shows-container')
                            if (!container) return;
                            container.innerHTML = "";
                            if (!Array.isArray(shows)) return;

                            shows.forEach(show => {
                                          const card = document.createElement('div')
                                          card.classList.add('movie-card')
                                          card.classList.add('flex-none') // Ensure flex-none is preserved if needed, though innerHTML has unrelated classes
                                          // Actually the user used innerHTML assignment to 'card' which is a div.
                                          // Let's stick to the user's structure but fix the variables.
                                          card.innerHTML = `
                          <div>               
                         <div class="flex-none w-[160px] md:w-[200px] aspect-[2/3] relative rounded bg-gray-800 overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 group">
                        <img src="https://simkl.in/posters/${show.poster}_m.jpg" alt="${show.title}" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span class="text-white font-bold text-center px-2 text-sm">${show.title}</span>
                        </div>
                        <!-- Progress Bar (Mocked for now as data structure varies) -->
                        <div class="absolute bottom-0 left-0 w-full h-1 bg-gray-600">
                             <div class="h-full bg-brand-500 w-[50%]"></div>
                        </div>
                      </div>
                      </div> 
                      `
                                          container.appendChild(card)

                            })
              }


              function renderContinueWatching(items) {
                            const container = document.getElementById('continue-watching-container');
                            if (!container) return;
                            container.innerHTML = '';

                            if (!Array.isArray(items)) return;

                            items.forEach(item => {
                                          // Determine properities based on type (movie vs episode)
                                          let title = item.title;
                                          let poster = item.poster;

                                          // If it's an episode, title/poster might be inside 'show'
                                          if (item.show) {
                                                        title = item.show.title;
                                                        poster = item.show.poster;
                                          }

                                          // Calculate progress percent
                                          // 'watched' is often a boolean or percent in Simkl, sometimes 'percent' field exists
                                          // For sync/playback, Simkl returns 'progress' (0-100) usually
                                          const percent = item.progress || 0;

                                          if (poster) {
                                                        const card = `
                            <div class="flex-none w-[160px] md:w-[200px] aspect-[2/3] relative rounded bg-gray-800 overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 group">
                              <img src="https://simkl.in/posters/${poster}_m.jpg" alt="${title}" class="w-full h-full object-cover">
                              <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span class="text-white font-bold text-center px-2 text-sm">${title}</span>
                              </div>
                              <div class="absolute bottom-0 left-0 w-full h-1 bg-gray-600">
                                   <div class="h-full bg-brand-500" style="width: ${percent}%"></div>
                              </div>
                            </div>
                          `;
                                                        container.innerHTML += card;
                                          }
                            });
              }


              function renderPremieres(premieres) {
                            const container = document.getElementById('movies-container')
                            if (!container) return;
                            container.innerHTML = '';

                            if (!Array.isArray(premieres)) {
                                          console.error('Render Premieres: Expected array but got:', premieres);
                                          return;
                            }

                            premieres.forEach(show => {
                                          if (show.poster) {
                                                        const card = `
                    <div class="flex-none w-[160px] md:w-[200px] aspect-[2/3] relative rounded bg-gray-800 overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 group">
                      <img src="https://simkl.in/posters/${show.poster}_m.jpg" alt="${show.title}" class="w-full h-full object-cover">
                      <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span class="text-white font-bold text-center px-2 text-sm">${show.title}</span>
                      </div>
                    </div>
                  `;

                                                        container.innerHTML += card;
                                          }
                            })
              }




              async function fetchGenres(token) {
                            try {
                                          // Using the "Popular on HBO" endpoint provided by the user
                                          const response = await fetch(`https://api.simkl.com/tv/genres/all/all-types/all-countries/hbo/all-years/popular-today?client_id=${CLIENT_ID}`, {
                                                        headers: {
                                                                      'Content-Type': 'application/json',
                                                                      'Authorization': `Bearer ${token}`,
                                                                      'simkl-api-key': CLIENT_ID
                                                        },
                                          });
                                          const data = await response.json();
                                          console.log('HBO/Genres Data:', data); // Debug log
                                          renderGenres(data);
                            } catch (error) {
                                          console.error('Failed to fetch genres', error);
                            }
              }

              function renderGenres(genres) {
                            const container = document.getElementById('genres-container');
                            if (!container) return;
                            container.innerHTML = '';

                            if (!Array.isArray(genres)) {
                                          console.error('Render Genres: Expected array but got:', genres);
                                          return;
                            }

                            genres.forEach(show => {
                                          if (show.poster) {
                                                        const card = `
                    <div class="flex-none w-[160px] md:w-[200px] aspect-[2/3] relative rounded bg-gray-800 overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 group">
                      <img src="https://simkl.in/posters/${show.poster}_m.jpg" alt="${show.title}" class="w-full h-full object-cover">
                      <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span class="text-white font-bold text-center px-2 text-sm">${show.title}</span>
                      </div>
                    </div>
                  `;
                                                        container.innerHTML += card;
                                          }
                            });
              }

              function renderMovies(movies) {
                            const container = document.getElementById('trending-container');
                            if (!container) return;

                            // Clear static placeholders
                            container.innerHTML = '';

                            // Loop through movies and create cards
                            movies.forEach(movie => {
                                          if (movie.poster) {
                                                        const card = `
                                                      <div class="flex-none w-[160px] md:w-[200px] aspect-[2/3] relative rounded bg-gray-800 overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 group">
                                                          <img src="https://simkl.in/posters/${movie.poster}_m.jpg" alt="${movie.title}" class="w-full h-full object-cover">
                                                          <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                              <span class="text-white font-bold text-center px-2 text-sm">${movie.title}</span>
                                                          </div>
                                                      </div>
                                                  `;
                                                        container.innerHTML += card;
                                          }
                            });
              }
});