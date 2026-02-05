export interface Profile {
  id: string
  created_at: string
  email: string
  username: string | null
  first_name: string | null
  last_name: string | null
  about_me: string | null
  avatar_url: string | null
  cover_image_url: string | null
  min_donation_price: number
  thank_you_message: string | null
  is_admin: boolean
  can_accept_payments: boolean
  seller_id: string | null
}

export interface Payment {
  id: string
  created_at: string
  amount: number
  charge_id: string | null
  message: string | null
  number_of_units: number
  payee_id: string
  beneficiary_id: string
  visibility_status: 'private' | 'public'
  payee?: Profile
  beneficiary?: Profile
}

export interface Post {
  id: string
  created_at: string
  user_id: string
  description: string
  image_url: string | null
  creator?: Profile
  comments?: Comment[]
  likes?: Like[]
  like_count?: number
  comment_count?: number
}

export interface Product {
  id: string
  created_at: string
  user_id: string
  name: string
  description: string
  price: number
  product_file_link: string | null
  image_url: string | null
  confirmation_text: string | null
  creator?: Profile
  reviews?: Review[]
}

export interface Goal {
  id: string
  created_at: string
  user_id: string
  title: string
  description: string | null
  target_amount: number
  current_progress_amount: number
  is_completed: boolean
}

export interface Comment {
  id: string
  created_at: string
  user_id: string
  post_id: string
  body: string
  creator?: Profile
}

export interface Like {
  id: string
  created_at: string
  user_id: string
  post_id: string
}

export interface Notification {
  id: string
  created_at: string
  type: 'donation' | 'comment' | 'like' | 'follow' | 'purchase'
  payment_id: string | null
  post_id: string | null
  recipient_user_id: string
  is_read: boolean
}

export interface Review {
  id: string
  created_at: string
  user_id: string
  product_id: string
  message: string | null
  rate: number
  reviewer?: Profile
}

export interface Visit {
  id: string
  created_at: string
  visitor_id: string | null
  visited_user_id: string
}

export interface Follow {
  id: string
  created_at: string
  follower_id: string
  following_id: string
}
