"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react"
import { Comment } from "@/types"
import { createSupabaseClient } from "@/lib/supabase"

interface CommentsSectionProps {
  toolId: string
  currentUserId?: string
}

interface CommentWithVotes extends Comment {
  upvotes: number
  downvotes: number
  user_vote?: 'up' | 'down' | null
}

export function CommentsSection({ toolId, currentUserId }: CommentsSectionProps) {
  const [comments, setComments] = useState<CommentWithVotes[]>([])
  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)

  const supabase = createSupabaseClient()

  const fetchComments = useCallback(async () => {
    try {
      const { data: commentsData, error } = await supabase
        .from('comments')
        .select(`
          *,
          profiles:user_id (
            full_name,
            email
          )
        `)
        .eq('tool_id', toolId)
        .is('parent_id', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching comments:', error)
        return
      }

      // Fetch vote counts and user votes for each comment
      const commentsWithVotes = await Promise.all(
        (commentsData || []).map(async (comment) => {
          const { data: voteData } = await supabase
            .from('comment_votes')
            .select('vote_type')
            .eq('comment_id', comment.id)

          const upvotes = voteData?.filter(v => v.vote_type === 'up').length || 0
          const downvotes = voteData?.filter(v => v.vote_type === 'down').length || 0

          let userVote = null
          if (currentUserId) {
            const { data: userVoteData } = await supabase
              .from('comment_votes')
              .select('vote_type')
              .eq('user_id', currentUserId)
              .eq('comment_id', comment.id)
              .single()

            userVote = userVoteData?.vote_type || null
          }

          return {
            ...comment,
            upvotes,
            downvotes,
            user_vote: userVote,
            user_name: comment.profiles?.full_name || comment.profiles?.email || 'Anonymous',
            user_email: comment.profiles?.email
          }
        })
      )

      setComments(commentsWithVotes)
    } catch (error) {
      console.error('Error in fetchComments:', error)
    } finally {
      setLoading(false)
    }
  }, [toolId, currentUserId, supabase])

  useEffect(() => {
    fetchComments()
  }, [fetchComments])

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUserId || !newComment.trim()) return

    setIsSubmitting(true)
    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          user_id: currentUserId,
          tool_id: toolId,
          content: newComment.trim()
        })

      if (!error) {
        setNewComment('')
        fetchComments() // Refresh comments
      }
    } catch (error) {
      console.error('Error submitting comment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleVoteComment = async (commentId: string, voteType: 'up' | 'down') => {
    if (!currentUserId) return

    try {
      const comment = comments.find(c => c.id === commentId)
      if (!comment) return

      // If user already voted the same way, remove the vote
      if (comment.user_vote === voteType) {
        const { error } = await supabase
          .from('comment_votes')
          .delete()
          .eq('user_id', currentUserId)
          .eq('comment_id', commentId)

        if (!error) {
          setComments(prev => prev.map(c => {
            if (c.id === commentId) {
              return {
                ...c,
                user_vote: null,
                upvotes: voteType === 'up' ? c.upvotes - 1 : c.upvotes,
                downvotes: voteType === 'down' ? c.downvotes - 1 : c.downvotes
              }
            }
            return c
          }))
        }
      } else {
        // Insert or update vote
        const { error } = await supabase
          .from('comment_votes')
          .upsert({
            user_id: currentUserId,
            comment_id: commentId,
            vote_type: voteType
          })

        if (!error) {
          setComments(prev => prev.map(c => {
            if (c.id === commentId) {
              let newUpvotes = c.upvotes
              let newDownvotes = c.downvotes

              if (c.user_vote === 'up' && voteType === 'down') {
                newUpvotes -= 1
                newDownvotes += 1
              } else if (c.user_vote === 'down' && voteType === 'up') {
                newDownvotes -= 1
                newUpvotes += 1
              } else if (!c.user_vote) {
                if (voteType === 'up') newUpvotes += 1
                else newDownvotes += 1
              }

              return {
                ...c,
                user_vote: voteType,
                upvotes: newUpvotes,
                downvotes: newDownvotes
              }
            }
            return c
          }))
        }
      }
    } catch (error) {
      console.error('Error voting on comment:', error)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-muted rounded-lg animate-pulse" />
        <div className="h-24 bg-muted rounded-lg animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <MessageSquare className="h-5 w-5" />
        <h3 className="text-lg font-semibold">
          Comments ({comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      {currentUserId ? (
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmitComment} className="space-y-4">
              <Textarea
                placeholder="Share your thoughts about this tool..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  disabled={isSubmitting || !newComment.trim()}
                >
                  {isSubmitting ? 'Posting...' : 'Post Comment'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">
              Please log in to post comments
            </p>
          </CardContent>
        </Card>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">
                No comments yet. Be the first to share your thoughts!
              </p>
            </CardContent>
          </Card>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{comment.user_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(comment.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 whitespace-pre-wrap">{comment.content}</p>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant={comment.user_vote === 'up' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => handleVoteComment(comment.id, 'up')}
                    disabled={!currentUserId}
                    className="flex items-center space-x-1"
                  >
                    <ThumbsUp className="h-4 w-4" />
                    <span>{comment.upvotes}</span>
                  </Button>
                  <Button
                    variant={comment.user_vote === 'down' ? 'destructive' : 'ghost'}
                    size="sm"
                    onClick={() => handleVoteComment(comment.id, 'down')}
                    disabled={!currentUserId}
                    className="flex items-center space-x-1"
                  >
                    <ThumbsDown className="h-4 w-4" />
                    <span>{comment.downvotes}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}