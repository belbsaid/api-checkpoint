import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch users from JSONPlaceholder API
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading amazing users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md">
          <div className="text-red-500 text-5xl mb-4 text-center">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Oops!</h2>
          <p className="text-gray-600 text-center">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 card-enter">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            User Directory
          </h1>
          <p className="text-xl text-white/90 font-light">
            Discover our amazing community of {listOfUser.length} users
          </p>
          <div className="mt-4 h-1 w-24 bg-white/50 mx-auto rounded-full"></div>
        </div>

        {/* User Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {listOfUser.map((user, index) => (
            <div 
              key={user.id}
              className="card-enter group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 hover:bg-white/20 hover:scale-105 hover:shadow-2xl transition-all duration-300 h-full">
                {/* User Avatar */}
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-linear-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {user.name.charAt(0)}
                  </div>
                  <div className="ml-4 flex-1">
                    <h2 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors">
                      {user.name}
                    </h2>
                    <p className="text-white/70 text-sm">@{user.username}</p>
                  </div>
                </div>

                {/* User Details */}
                <div className="space-y-3">
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📧</span>
                    <div className="flex-1">
                      <p className="text-white/60 text-xs font-medium uppercase tracking-wide">Email</p>
                      <p className="text-white text-sm break-all">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📱</span>
                    <div className="flex-1">
                      <p className="text-white/60 text-xs font-medium uppercase tracking-wide">Phone</p>
                      <p className="text-white text-sm">{user.phone.split(' ')[0]}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="text-2xl mr-3">🌐</span>
                    <div className="flex-1">
                      <p className="text-white/60 text-xs font-medium uppercase tracking-wide">Website</p>
                      <p className="text-white text-sm truncate">{user.website}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📍</span>
                    <div className="flex-1">
                      <p className="text-white/60 text-xs font-medium uppercase tracking-wide">Location</p>
                      <p className="text-white text-sm">{user.address.city}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="text-2xl mr-3">🏢</span>
                    <div className="flex-1">
                      <p className="text-white/60 text-xs font-medium uppercase tracking-wide">Company</p>
                      <p className="text-white text-sm font-medium">{user.company.name}</p>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button className="mt-6 w-full bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-white/80">
          <p className="text-sm">
            Powered by JSONPlaceholder API • Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
};

