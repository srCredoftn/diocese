/**
 * Types pour le système de discussions (réseau social)
 * 
 * Ces types correspondent à la structure de la base de données
 * définie dans /BACKEND_ADMIN_REQUIREMENTS.md section 11
 */

export type PostStatus = 'draft' | 'published' | 'archived' | 'hidden';
export type PostVisibility = 'public' | 'members_only' | 'clergy_only';
export type ReactionType = 'like' | 'love' | 'pray' | 'amen';
export type CommentStatus = 'published' | 'hidden' | 'deleted';

export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  role: string;
  created_at: string;
}

export interface Post {
  id: number;
  author_id: string;
  author?: User;
  content: string;
  image_url?: string;
  video_url?: string;
  status: PostStatus;
  visibility: PostVisibility;
  allow_comments: boolean;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
  published_at?: string;
  
  // Statistiques calculées
  reactions_count?: number;
  comments_count?: number;
  shares_count?: number;
  reactions?: Reaction[];
  user_reaction?: ReactionType;
}

export interface Reaction {
  id: number;
  post_id?: number;
  comment_id?: number;
  user_id: string;
  user?: User;
  type: ReactionType;
  created_at: string;
}

export interface ReactionSummary {
  total: number;
  breakdown: {
    like: number;
    love: number;
    pray: number;
    amen: number;
  };
  user_reaction?: ReactionType;
}

export interface Comment {
  id: number;
  post_id: number;
  parent_comment_id?: number;
  author_id: string;
  author?: User;
  content: string;
  image_url?: string;
  status: CommentStatus;
  created_at: string;
  updated_at: string;
  
  // Statistiques calculées
  reactions_count?: number;
  replies_count?: number;
  reactions?: Reaction[];
  replies?: Comment[];
}

export interface Share {
  id: number;
  post_id: number;
  user_id: string;
  user?: User;
  comment?: string;
  created_at: string;
}

// Requêtes API

export interface GetPostsParams {
  page?: number;
  limit?: number;
  sort?: 'recent' | 'popular' | 'following';
  status?: PostStatus;
  author_id?: string;
  visibility?: PostVisibility;
}

export interface CreatePostData {
  content: string;
  image_url?: string;
  video_url?: string;
  visibility?: PostVisibility;
  status?: PostStatus;
  allow_comments?: boolean;
}

export interface UpdatePostData {
  content?: string;
  image_url?: string;
  video_url?: string;
  status?: PostStatus;
  allow_comments?: boolean;
  is_pinned?: boolean;
}

export interface CreateCommentData {
  content: string;
  parent_comment_id?: number;
  image_url?: string;
}

export interface CreateReactionData {
  type: ReactionType;
}

export interface SharePostData {
  comment?: string;
}

// Réponses API

export interface PostsResponse {
  success: boolean;
  data: {
    posts: Post[];
    total: number;
    page: number;
    limit: number;
  };
}

export interface PostResponse {
  success: boolean;
  data: {
    post: Post;
    author: User;
    reactions: ReactionSummary;
    comments_count: number;
  };
}

export interface CommentsResponse {
  success: boolean;
  data: {
    comments: Comment[];
    total: number;
  };
}

export interface ReactionsResponse {
  success: boolean;
  data: ReactionSummary;
}

export interface ShareResponse {
  success: boolean;
  data: {
    share_count: number;
  };
}

// Statistiques Admin

export interface DiscussionStats {
  total_posts: number;
  posts_today: number;
  total_comments: number;
  total_reactions: number;
  total_shares: number;
  active_users_today: number;
  top_posts: Post[];
  recent_activity: Array<{
    type: 'post' | 'comment' | 'reaction' | 'share';
    user: User;
    timestamp: string;
    details: string;
  }>;
}

// Notifications

export interface Notification {
  id: number;
  user_id: string;
  type: 'comment' | 'reply' | 'reaction' | 'mention' | 'share';
  post_id?: number;
  comment_id?: number;
  actor_id: string;
  actor?: User;
  content: string;
  read: boolean;
  created_at: string;
}

// Signalements (Reports)

export interface Report {
  id: number;
  reporter_id: string;
  reporter?: User;
  post_id?: number;
  comment_id?: number;
  reason: 'spam' | 'inappropriate' | 'offensive' | 'other';
  description?: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  created_at: string;
  resolved_at?: string;
  resolved_by?: string;
}
