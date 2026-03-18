export function reducer(state, action) {
  switch (action.type) {
    case 'AUTH_LOGIN':
      return { ...state, currentUser: action.payload, isAuthLoading: false };
    case 'AUTH_LOGOUT':
      return { ...state, currentUser: null };
    case 'AUTH_SIGNUP':
      return {
        ...state,
        users: [...state.users, action.payload],
        currentUser: action.payload,
        isAuthLoading: false,
      };
    case 'AUTH_SET_LOADING':
      return { ...state, isAuthLoading: action.payload };

    case 'POSTS_CREATE':
      return { ...state, posts: [action.payload, ...state.posts] };
    case 'POSTS_LIKE_TOGGLE': {
      const { postId, userId } = action.payload;
      return {
        ...state,
        posts: state.posts.map(post => {
          if (post.id !== postId) return post;
          const liked = post.likeIDs.includes(userId);
          return {
            ...post,
            likeIDs: liked
              ? post.likeIDs.filter(id => id !== userId)
              : [...post.likeIDs, userId],
          };
        }),
      };
    }
    case 'POSTS_ADD_COMMENT': {
      const { postId, comment } = action.payload;
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === postId
            ? { ...post, comments: [...post.comments, comment] }
            : post
        ),
      };
    }

    case 'USERS_FOLLOW_TOGGLE': {
      const { currentUserId, targetUserId } = action.payload;
      return {
        ...state,
        users: state.users.map(user => {
          if (user.id === currentUserId) {
            const isFollowing = user.followingIDs.includes(targetUserId);
            return {
              ...user,
              followingIDs: isFollowing
                ? user.followingIDs.filter(id => id !== targetUserId)
                : [...user.followingIDs, targetUserId],
            };
          }
          if (user.id === targetUserId) {
            const isFollower = user.followerIDs.includes(currentUserId);
            return {
              ...user,
              followerIDs: isFollower
                ? user.followerIDs.filter(id => id !== currentUserId)
                : [...user.followerIDs, currentUserId],
            };
          }
          return user;
        }),
        currentUser: state.currentUser?.id === currentUserId
          ? (() => {
              const isFollowing = state.currentUser.followingIDs.includes(targetUserId);
              return {
                ...state.currentUser,
                followingIDs: isFollowing
                  ? state.currentUser.followingIDs.filter(id => id !== targetUserId)
                  : [...state.currentUser.followingIDs, targetUserId],
              };
            })()
          : state.currentUser,
      };
    }

    case 'USERS_UPDATE_PROFILE': {
      const { userId, updates } = action.payload;
      return {
        ...state,
        users: state.users.map(u => u.id === userId ? { ...u, ...updates } : u),
        currentUser: state.currentUser?.id === userId
          ? { ...state.currentUser, ...updates }
          : state.currentUser,
      };
    }

    case 'NOTIFICATIONS_ADD':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    case 'NOTIFICATIONS_MARK_ALL_READ':
      return {
        ...state,
        notifications: state.notifications.map(n => ({ ...n, read: true })),
      };
    case 'NOTIFICATIONS_CLEAR':
      return { ...state, notifications: [] };

    case 'UI_TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'UI_SHOW_TOAST':
      return { ...state, toastMessage: action.payload };
    case 'UI_HIDE_TOAST':
      return { ...state, toastMessage: null };
    case 'UI_OPEN_CREATE_POST':
      return { ...state, isCreatePostOpen: true };
    case 'UI_CLOSE_CREATE_POST':
      return { ...state, isCreatePostOpen: false };

    default:
      return state;
  }
}
