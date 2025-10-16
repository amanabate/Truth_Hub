import React from 'react';
import LessonCard from '../Lessons/LessonCard';
import SearchBar from '../UI/SearchBar';
import { lessonsData } from '../../data/lessons';

const MainContent = ({ selectedCategory, searchTerm, setSearchTerm }) => {
  // Filter lessons based on category and search term
  const filteredLessons = lessonsData.filter(lesson => {
    const matchesCategory = selectedCategory === 'All' || lesson.category === selectedCategory;
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="container mx-auto p-6">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {selectedCategory} Tutorials
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Learn {selectedCategory === 'All' ? 'web development' : selectedCategory} with our comprehensive tutorials
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        {/* Results Info */}
        <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <p className="text-gray-600 dark:text-gray-300">
            Showing {filteredLessons.length} {filteredLessons.length === 1 ? 'lesson' : 'lessons'}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchTerm && ` for "${searchTerm}"`}
          </p>
        </div>

        {/* Lessons Grid */}
        {filteredLessons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {filteredLessons.map((lesson, index) => (
              <div 
                key={lesson.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <LessonCard lesson={lesson} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 animate-fade-in">
            <div className="w-24 h-24 mx-auto mb-4 text-gray-400 dark:text-gray-500">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No lessons found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default MainContent;