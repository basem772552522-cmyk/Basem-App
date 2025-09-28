import React from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Search, MessageCircle, MoreVertical, User, LogOut, Users } from 'lucide-react';

const ChatList = ({
  isOnline,
  user,
  showSettings,
  setShowSettings,
  setShowProfileEdit,
  setShowContactsSync,
  logout,
  searchQuery,
  handleSearchChange,
  searchUsers,
  searchResults,
  setSearchQuery,
  setSearchResults,
  startChat,
  getDisplayName,
  formatLastSeen,
  chats,
  openChat,
  formatTime,
}) => {
  return (
    <div className="w-full h-screen bg-white flex flex-col view-transition">
      {!isOnline && (
        <div className="bg-yellow-100 border-b border-yellow-200 px-3 py-2 text-center">
          <div className="flex items-center justify-center space-x-2 space-x-reverse">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-xs text-yellow-800">لا يوجد اتصال بالإنترنت</span>
          </div>
        </div>
      )}
      <div className="bg-gray-50 p-3 sm:p-4 border-b border-gray-200 app-header">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center space-x-2 space-x-reverse">
            <h1 className="text-lg sm:text-xl font-semibold text-gray-800 app-title">BasemApp</h1>
            {user && (
              <div className="flex items-center space-x-1 space-x-reverse bg-green-100 px-2 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-800 font-medium">متصل</span>
              </div>
            )}
          </div>
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSettings(!showSettings)}
              className="text-gray-600 hover:bg-gray-100 p-2 touch-target"
            >
              <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            {showSettings && (
              <div className="absolute left-0 top-full mt-2 w-44 sm:w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50 settings-menu">
                <div className="py-2">
                  <button
                    onClick={() => {
                      setShowProfileEdit(true);
                      setShowSettings(false);
                    }}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-right hover:bg-gray-50 flex items-center space-x-2 sm:space-x-3 space-x-reverse settings-item"
                  >
                    <User className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
                    <span className="text-sm sm:text-base">الملف الشخصي</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowContactsSync(true);
                      setShowSettings(false);
                    }}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-right hover:bg-gray-50 flex items-center space-x-2 sm:space-x-3 space-x-reverse settings-item"
                  >
                    <Users className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
                    <span className="text-sm sm:text-base">تزامن جهات الاتصال</span>
                  </button>
                  <hr className="my-1" />
                  <button
                    onClick={() => {
                      setShowSettings(false);
                      logout();
                    }}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-right hover:bg-red-50 flex items-center space-x-2 sm:space-x-3 space-x-reverse text-red-600 settings-item"
                  >
                    <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-sm sm:text-base">تسجيل الخروج</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3 sm:w-4 sm:h-4" />
          <Input
            type="text"
            placeholder="ابحث عن مستخدم بالاسم أو البريد..."
            className="pr-8 sm:pr-10 bg-gray-100 border-0 rounded-lg text-right search-input h-8 sm:h-9 text-xs sm:text-sm"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            onFocus={() => {
              if (searchQuery.trim().length >= 2) {
                searchUsers();
              }
            }}
          />
          {searchQuery.length >= 2 && searchResults.length === 0 && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-emerald-500"></div>
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {searchQuery && searchQuery.length >= 2 ? (
          <div className="p-2">
            <div className="flex items-center justify-between p-2 mb-2">
              <h3 className="text-xs sm:text-sm font-medium text-gray-500">
                نتائج البحث عن "{searchQuery}"
              </h3>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                }}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                مسح
              </button>
            </div>
            {searchResults.length > 0 ? (
              searchResults.map((user) => (
                <div
                  key={user.id}
                  className="p-3 sm:p-4 border border-gray-100 rounded-lg mb-2 hover:bg-emerald-50 hover:border-emerald-200 cursor-pointer transition-all duration-200 user-item"
                >
                  <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
                    <div className="relative">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 chat-avatar border-2 border-emerald-100">
                        {user.avatar_url ? (
                          <img
                            src={user.avatar_url}
                            alt={getDisplayName(user)}
                            className="w-full h-full object-cover rounded-full"
                          />
                        ) : (
                          <AvatarFallback className="w-10 h-10 sm:w-12 sm:h-12 text-sm sm:text-lg bg-emerald-100 text-emerald-700 font-semibold">
                            {user.username[0].toUpperCase()}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      {user.is_online && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div
                      className="flex-1 min-w-0 cursor-pointer"
                      onClick={() => startChat(user.id)}
                    >
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                          {getDisplayName(user)}
                        </h3>
                        <span className="text-xs text-gray-500">(@{user.username})</span>
                        {user.is_online && (
                          <div className="flex items-center space-x-1 space-x-reverse bg-green-100 px-2 py-1 rounded-full ml-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-xs text-green-800 font-medium">متصل</span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 text-xs sm:text-sm truncate mt-0.5">
                        {user.email}
                      </p>
                      {!user.is_online && user.last_seen && (
                        <p className="text-gray-400 text-xs mt-0.5">
                          آخر ظهور: {formatLastSeen(user.last_seen)}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          startChat(user.id);
                        }}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 text-xs"
                      >
                        محادثة
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">لا توجد نتائج للبحث عن "{searchQuery}"</p>
                <p className="text-xs text-gray-400 mt-1">جرب كتابة اسم مختلف أو بريد إلكتروني</p>
              </div>
            )}
          </div>
        ) : chats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 p-4 sm:p-8">
            <MessageCircle className="w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4 text-gray-300" />
            <h3 className="text-base sm:text-lg font-medium mb-2">لا توجد محادثات</h3>
            <p className="text-xs sm:text-sm text-center">ابحث عن مستخدم لبدء محادثة جديدة</p>
            <p className="text-xs text-gray-400 mt-2">اكتب أكثر من حرفين للبحث</p>
            <div className="text-center mt-8">
              <p className="text-[10px] text-gray-300 opacity-75">Made with Emergent</p>
            </div>
          </div>
        ) : (
          <div>
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => openChat(chat)}
                className="p-3 sm:p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors chat-item"
              >
                <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
                  <div className="relative">
                    <Avatar className="w-10 h-10 sm:w-12 sm:h-12 chat-avatar">
                      {chat.other_user?.avatar_url ? (
                        <img
                          src={chat.other_user.avatar_url}
                          alt={getDisplayName(chat.other_user)}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <AvatarFallback className="w-10 h-10 sm:w-12 sm:h-12 text-sm sm:text-lg bg-emerald-100 text-emerald-700">
                          {chat.other_user?.username?.[0]?.toUpperCase()}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    {chat.other_user?.is_online && (
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full border-2 border-white absolute -bottom-0.5 -right-0.5"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">
                        {getDisplayName(chat.other_user)}
                      </h3>
                      {chat.last_message && (
                        <span className="text-xs text-gray-500">
                          {formatTime(chat.last_message.timestamp)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-gray-600 text-xs sm:text-sm truncate">
                        {chat.last_message?.content || 'لا توجد رسائل'}
                      </p>
                      {chat.other_user?.is_online ? (
                        <div className="flex items-center space-x-1 space-x-reverse bg-green-100 px-2 py-1 rounded-full">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-green-800 font-medium">متصل</span>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">
                          {formatLastSeen(chat.other_user?.last_seen)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatList;