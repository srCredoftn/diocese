/**
 * API Client pour le système de discussions
 * 
 * Ce fichier contient toutes les fonctions pour interagir avec l'API
 * des discussions (posts, commentaires, réactions)
 * 
 * IMPORTANT : Les URLs d'API sont en placeholder. 
 * Remplacer par les vraies URLs lors de l'intégration backend.
 */

import type {
  Post,
  Comment,
  Reaction,
  GetPostsParams,
  CreatePostData,
  UpdatePostData,
  CreateCommentData,
  CreateReactionData,
  SharePostData,
  PostsResponse,
  PostResponse,
  CommentsResponse,
  ReactionsResponse,
  ShareResponse,
  ReactionType
} from '../../types/discussions';

const API_BASE_URL = '/api/discussions'; // À remplacer par la vraie URL

/**
 * Posts
 */

export async function getPosts(params?: GetPostsParams): Promise<PostsResponse> {
  const queryParams = new URLSearchParams();
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
  }

  const response = await fetch(`${API_BASE_URL}/posts?${queryParams.toString()}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.statusText}`);
  }
  
  return response.json();
}

export async function getPost(postId: number): Promise<PostResponse> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch post: ${response.statusText}`);
  }
  
  return response.json();
}

export async function createPost(
  data: CreatePostData,
  authToken: string
): Promise<Post> {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    throw new Error(`Failed to create post: ${response.statusText}`);
  }
  
  const result = await response.json();
  return result.data;
}

export async function updatePost(
  postId: number,
  data: UpdatePostData,
  authToken: string
): Promise<Post> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    throw new Error(`Failed to update post: ${response.statusText}`);
  }
  
  const result = await response.json();
  return result.data;
}

export async function deletePost(
  postId: number,
  authToken: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${authToken}`
    }
  });
  
  if (!response.ok) {
    throw new Error(`Failed to delete post: ${response.statusText}`);
  }
}

/**
 * Réactions
 */

export async function addReaction(
  postId: number,
  type: ReactionType,
  authToken: string
): Promise<Reaction> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/reactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify({ type })
  });
  
  if (!response.ok) {
    throw new Error(`Failed to add reaction: ${response.statusText}`);
  }
  
  const result = await response.json();
  return result.data;
}

export async function removeReaction(
  postId: number,
  authToken: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/reactions`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${authToken}`
    }
  });
  
  if (!response.ok) {
    throw new Error(`Failed to remove reaction: ${response.statusText}`);
  }
}

export async function getReactions(postId: number): Promise<ReactionsResponse> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/reactions`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch reactions: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Commentaires
 */

export async function getComments(
  postId: number,
  params?: { page?: number; limit?: number; sort?: 'oldest' | 'newest' }
): Promise<CommentsResponse> {
  const queryParams = new URLSearchParams();
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
  }

  const response = await fetch(
    `${API_BASE_URL}/posts/${postId}/comments?${queryParams.toString()}`
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch comments: ${response.statusText}`);
  }
  
  return response.json();
}

export async function createComment(
  postId: number,
  data: CreateCommentData,
  authToken: string
): Promise<Comment> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    throw new Error(`Failed to create comment: ${response.statusText}`);
  }
  
  const result = await response.json();
  return result.data;
}

export async function updateComment(
  commentId: number,
  content: string,
  authToken: string
): Promise<Comment> {
  const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify({ content })
  });
  
  if (!response.ok) {
    throw new Error(`Failed to update comment: ${response.statusText}`);
  }
  
  const result = await response.json();
  return result.data;
}

export async function deleteComment(
  commentId: number,
  authToken: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${authToken}`
    }
  });
  
  if (!response.ok) {
    throw new Error(`Failed to delete comment: ${response.statusText}`);
  }
}

export async function addCommentReaction(
  commentId: number,
  type: ReactionType,
  authToken: string
): Promise<Reaction> {
  const response = await fetch(`${API_BASE_URL}/comments/${commentId}/reactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify({ type })
  });
  
  if (!response.ok) {
    throw new Error(`Failed to add reaction to comment: ${response.statusText}`);
  }
  
  const result = await response.json();
  return result.data;
}

/**
 * Partages
 */

export async function sharePost(
  postId: number,
  data: SharePostData,
  authToken: string
): Promise<ShareResponse> {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/share`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    throw new Error(`Failed to share post: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fonctions utilitaires
 */

export function formatPostDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMinutes < 1) return 'À l\'instant';
  if (diffInMinutes < 60) return `Il y a ${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''}`;
  if (diffInHours < 24) return `Il y a ${diffInHours} heure${diffInHours > 1 ? 's' : ''}`;
  if (diffInDays < 7) return `Il y a ${diffInDays} jour${diffInDays > 1 ? 's' : ''}`;
  
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function validatePostContent(content: string): { valid: boolean; error?: string } {
  if (!content || content.trim().length === 0) {
    return { valid: false, error: 'Le contenu ne peut pas être vide' };
  }
  
  if (content.length > 5000) {
    return { valid: false, error: 'Le contenu ne peut pas dépasser 5000 caractères' };
  }
  
  return { valid: true };
}

export function validateCommentContent(content: string): { valid: boolean; error?: string } {
  if (!content || content.trim().length === 0) {
    return { valid: false, error: 'Le commentaire ne peut pas être vide' };
  }
  
  if (content.length > 2000) {
    return { valid: false, error: 'Le commentaire ne peut pas dépasser 2000 caractères' };
  }
  
  return { valid: true };
}
