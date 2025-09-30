"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, ThumbsUp, ThumbsDown, ExternalLink } from "lucide-react"
import { Tool } from "@/types"
import { createSupabaseClient } from "@/lib/supabase"

interface ToolCardProps {
  tool: Tool
  currentUserId?: string
}

export function ToolCard({ tool, currentUserId }: ToolCardProps) {
  const [isVoting, setIsVoting] = useState(false)
  const [isFavoriting, setIsFavoriting] = useState(false)
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(tool.user_vote || null)
  const [isFavorited, setIsFavorited] = useState(tool.is_favorited || false)
  const [upvotes, setUpvotes] = useState(tool.upvotes || 0)
  const [downvotes, setDownvotes] = useState(tool.downvotes || 0)
  
  const supabase = createSupabaseClient()

  const handleVote = async (voteType: 'up' | 'down') => {
    if (!currentUserId) {
      // Redirect to sign in
      return
    }

    if (isVoting) return

    setIsVoting(true)

    try {
      // If user already voted the same way, remove the vote
      if (userVote === voteType) {
        const { error } = await supabase
          .from('votes')
          .delete()
          .eq('user_id', currentUserId)
          .eq('tool_id', tool.id)

        if (!error) {
          setUserVote(null)
          if (voteType === 'up') {
            setUpvotes(prev => prev - 1)
          } else {
            setDownvotes(prev => prev - 1)
          }
        }
      } else {
        // Insert or update vote
        const { error } = await supabase
          .from('votes')
          .upsert({
            user_id: currentUserId,
            tool_id: tool.id,
            vote_type: voteType
          })

        if (!error) {
          // Update local state
          if (userVote === 'up' && voteType === 'down') {
            setUpvotes(prev => prev - 1)
            setDownvotes(prev => prev + 1)
          } else if (userVote === 'down' && voteType === 'up') {
            setDownvotes(prev => prev - 1)
            setUpvotes(prev => prev + 1)
          } else if (!userVote) {
            if (voteType === 'up') {
              setUpvotes(prev => prev + 1)
            } else {
              setDownvotes(prev => prev + 1)
            }
          }
          setUserVote(voteType)
        }
      }
    } catch (error) {
      console.error('Error voting:', error)
    } finally {
      setIsVoting(false)
    }
  }

  const handleFavorite = async () => {
    if (!currentUserId) {
      return
    }

    if (isFavoriting) return

    setIsFavoriting(true)

    try {
      if (isFavorited) {
        // Remove from favorites
        const { error } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', currentUserId)
          .eq('tool_id', tool.id)

        if (!error) {
          setIsFavorited(false)
        }
      } else {
        // Add to favorites
        const { error } = await supabase
          .from('favorites')
          .insert({
            user_id: currentUserId,
            tool_id: tool.id
          })

        if (!error) {
          setIsFavorited(true)
        }
      }
    } catch (error) {
      console.error('Error favoriting:', error)
    } finally {
      setIsFavoriting(false)
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {tool.logo_url && (
              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted">
                <Image
                  src={tool.logo_url}
                  alt={`${tool.name} logo`}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
            )}
            <div>
              <CardTitle className="text-lg">
                <Link 
                  href={`/tools/${tool.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {tool.name}
                </Link>
              </CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm font-medium text-muted-foreground">
                  {tool.price}
                </span>
                <Link
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <CardDescription className="line-clamp-3">
          {tool.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant={userVote === 'up' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleVote('up')}
              disabled={isVoting || !currentUserId}
              className="flex items-center space-x-1"
            >
              <ThumbsUp className="h-4 w-4" />
              <span>{upvotes}</span>
            </Button>
            <Button
              variant={userVote === 'down' ? 'destructive' : 'ghost'}
              size="sm"
              onClick={() => handleVote('down')}
              disabled={isVoting || !currentUserId}
              className="flex items-center space-x-1"
            >
              <ThumbsDown className="h-4 w-4" />
              <span>{downvotes}</span>
            </Button>
          </div>
          
          <Button
            variant={isFavorited ? 'default' : 'ghost'}
            size="sm"
            onClick={handleFavorite}
            disabled={isFavoriting || !currentUserId}
            className="flex items-center space-x-1"
          >
            <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">
              {isFavorited ? 'Favorited' : 'Favorite'}
            </span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}