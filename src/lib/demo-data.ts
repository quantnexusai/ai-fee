import type { Profile, Payment, Post, Product, Goal, Comment, Review, Notification, Follow } from './types'

export const isDemoMode = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  return !supabaseUrl || supabaseUrl === '' || supabaseUrl.includes('placeholder')
}

export const demoUser = {
  id: 'demo-user-id',
  email: 'demo@aifee.dev',
  created_at: new Date().toISOString(),
}

export const demoProfile: Profile = {
  id: 'demo-user-id',
  created_at: new Date().toISOString(),
  email: 'demo@aifee.dev',
  username: 'demouser',
  first_name: 'Demo',
  last_name: 'Creator',
  about_me: 'Digital artist and illustrator sharing my journey. I create whimsical illustrations, zines, and printable art for fellow daydreamers.',
  avatar_url: null,
  cover_image_url: null,
  min_donation_price: 3,
  thank_you_message: 'Thank you so much for your generous support! Every contribution fuels my creative journey.',
  is_admin: true,
  can_accept_payments: true,
  seller_id: null,
}

export const demoCreators: Profile[] = [
  {
    id: 'creator-1',
    created_at: new Date(Date.now() - 90 * 86400000).toISOString(),
    email: 'luna@example.com',
    username: 'lunaink',
    first_name: 'Luna',
    last_name: 'Morales',
    about_me: 'Watercolor artist inspired by nature and quiet mornings. Sharing my process, tutorials, and the occasional cat sketch.',
    avatar_url: null,
    cover_image_url: null,
    min_donation_price: 3,
    thank_you_message: 'Your kindness keeps my brushes wet and my heart full.',
    is_admin: false,
    can_accept_payments: true,
    seller_id: null,
  },
  {
    id: 'creator-2',
    created_at: new Date(Date.now() - 120 * 86400000).toISOString(),
    email: 'kai@example.com',
    username: 'kaibeats',
    first_name: 'Kai',
    last_name: 'Nakamura',
    about_me: 'Lo-fi producer and sound designer. I make beats for rainy afternoons and late-night coding sessions.',
    avatar_url: null,
    cover_image_url: null,
    min_donation_price: 5,
    thank_you_message: 'Thanks for vibing with me. New sounds coming soon.',
    is_admin: false,
    can_accept_payments: true,
    seller_id: null,
  },
  {
    id: 'creator-3',
    created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
    email: 'sage@example.com',
    username: 'sagewrites',
    first_name: 'Sage',
    last_name: 'Chen',
    about_me: 'Poet and essayist exploring stillness, memory, and belonging. Words are how I make sense of the world.',
    avatar_url: null,
    cover_image_url: null,
    min_donation_price: 3,
    thank_you_message: 'Thank you for reading and for believing in the quiet power of words.',
    is_admin: false,
    can_accept_payments: true,
    seller_id: null,
  },
  {
    id: 'creator-4',
    created_at: new Date(Date.now() - 45 * 86400000).toISOString(),
    email: 'olive@example.com',
    username: 'olivemakes',
    first_name: 'Olive',
    last_name: 'Patterson',
    about_me: 'Ceramicist and maker. I throw pots, bake bread, and document the slow craft of making things by hand.',
    avatar_url: null,
    cover_image_url: null,
    min_donation_price: 5,
    thank_you_message: 'Your support helps me keep the kiln warm and the studio doors open.',
    is_admin: false,
    can_accept_payments: true,
    seller_id: null,
  },
  {
    id: 'creator-5',
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    email: 'finn@example.com',
    username: 'finnframes',
    first_name: 'Finn',
    last_name: 'Aldridge',
    about_me: 'Documentary photographer capturing everyday beauty in overlooked places. Based in Portland, wandering everywhere.',
    avatar_url: null,
    cover_image_url: null,
    min_donation_price: 3,
    thank_you_message: 'Every contribution helps me travel further and tell more stories through my lens.',
    is_admin: false,
    can_accept_payments: true,
    seller_id: null,
  },
]

export const demoPosts: Post[] = [
  {
    id: 'post-1',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    description: 'Just finished a new series of botanical illustrations. These were inspired by the wildflowers I found on my morning walks last week. Sometimes the best creative fuel is simply stepping outside.',
    image_url: null,
    like_count: 24,
    comment_count: 5,
  },
  {
    id: 'post-2',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    description: 'Thank you to everyone who supported my new zine! We hit the funding goal in just 3 days. Production is underway and I cannot wait to share the finished product with you all.',
    image_url: null,
    like_count: 41,
    comment_count: 12,
  },
  {
    id: 'post-3',
    created_at: new Date(Date.now() - 12 * 86400000).toISOString(),
    user_id: 'creator-1',
    description: 'Experimenting with a new technique — wet-on-wet watercolor with ink outlines. The results are unpredictable and that is exactly what I love about it.',
    image_url: null,
    like_count: 18,
    comment_count: 3,
  },
  {
    id: 'post-4',
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
    user_id: 'creator-2',
    description: 'New beat tape dropping next Friday. Six tracks, all produced on hardware only. No computer, no DAW — just a sampler, a drum machine, and a lot of patience.',
    image_url: null,
    like_count: 33,
    comment_count: 8,
  },
  {
    id: 'post-5',
    created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    user_id: 'creator-3',
    description: 'Published a new essay on the concept of "thin places" — those moments where the distance between the ordinary and the sacred feels impossibly small. Link in my shop.',
    image_url: null,
    like_count: 27,
    comment_count: 6,
  },
  {
    id: 'post-6',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
    user_id: 'creator-4',
    description: 'Glazing day at the studio. There is something deeply satisfying about applying color to a form you shaped with your own hands weeks ago. Patience rewarded.',
    image_url: null,
    like_count: 15,
    comment_count: 2,
  },
]

export const demoProducts: Product[] = [
  {
    id: 'product-1',
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    name: 'Botanical Illustration Pack',
    description: 'A collection of 12 high-resolution botanical illustrations, perfect for prints, cards, or digital wallpapers. Includes both color and line-art versions.',
    price: 12,
    product_file_link: null,
    image_url: null,
    confirmation_text: 'Thank you for your purchase! Your download link has been sent to your email.',
  },
  {
    id: 'product-2',
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    name: 'Creative Process Zine (PDF)',
    description: 'A 24-page digital zine documenting my creative process, favorite tools, and daily rituals. Includes exclusive sketches and behind-the-scenes notes.',
    price: 8,
    product_file_link: null,
    image_url: null,
    confirmation_text: 'Your zine is on its way! Check your email for the PDF download.',
  },
  {
    id: 'product-3',
    created_at: new Date(Date.now() - 45 * 86400000).toISOString(),
    user_id: 'creator-2',
    name: 'Rainy Afternoon Sample Pack',
    description: '50 royalty-free lo-fi samples including vinyl crackle, rain ambiance, muted keys, and dusty drum breaks. Perfect for producers and content creators.',
    price: 15,
    product_file_link: null,
    image_url: null,
    confirmation_text: 'Download link sent! Make something beautiful.',
  },
  {
    id: 'product-4',
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    user_id: 'creator-3',
    name: 'Thin Places: Collected Essays',
    description: 'A curated collection of 8 essays exploring stillness, memory, and the sacred ordinary. Available as a beautifully formatted ebook.',
    price: 6,
    product_file_link: null,
    image_url: null,
    confirmation_text: 'Thank you for supporting independent writing. Your ebook is in your inbox.',
  },
  {
    id: 'product-5',
    created_at: new Date(Date.now() - 25 * 86400000).toISOString(),
    user_id: 'creator-1',
    name: 'Procreate Watercolor Brush Set',
    description: 'A set of 20 custom Procreate brushes that mimic real watercolor effects. Includes splatter, wash, dry brush, and blending brushes.',
    price: 10,
    product_file_link: null,
    image_url: null,
    confirmation_text: 'Brushes are yours! Install them in Procreate and start painting.',
  },
]

export const demoPayments: Payment[] = [
  {
    id: 'pay-1',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
    amount: 9,
    charge_id: null,
    message: 'Love your botanical series! Keep creating beautiful things.',
    number_of_units: 3,
    payee_id: 'supporter-1',
    beneficiary_id: 'demo-user-id',
    visibility_status: 'public',
  },
  {
    id: 'pay-2',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    amount: 15,
    charge_id: null,
    message: 'Your zine was incredible. Here is a little extra to say thanks.',
    number_of_units: 5,
    payee_id: 'supporter-2',
    beneficiary_id: 'demo-user-id',
    visibility_status: 'public',
  },
  {
    id: 'pay-3',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    amount: 3,
    charge_id: null,
    message: null,
    number_of_units: 1,
    payee_id: 'supporter-3',
    beneficiary_id: 'demo-user-id',
    visibility_status: 'private',
  },
  {
    id: 'pay-4',
    created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
    amount: 6,
    charge_id: null,
    message: 'For the morning walks and the wildflowers.',
    number_of_units: 2,
    payee_id: 'supporter-4',
    beneficiary_id: 'demo-user-id',
    visibility_status: 'public',
  },
  {
    id: 'pay-5',
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    amount: 25,
    charge_id: null,
    message: 'Your art brings me so much joy. Thank you for sharing your gift.',
    number_of_units: 5,
    payee_id: 'supporter-5',
    beneficiary_id: 'demo-user-id',
    visibility_status: 'public',
  },
  {
    id: 'pay-6',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    amount: 10,
    charge_id: null,
    message: 'Great beats, Kai! The new tape is fire.',
    number_of_units: 2,
    payee_id: 'demo-user-id',
    beneficiary_id: 'creator-2',
    visibility_status: 'public',
  },
  {
    id: 'pay-7',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
    amount: 6,
    charge_id: null,
    message: 'Beautiful writing, Sage.',
    number_of_units: 2,
    payee_id: 'demo-user-id',
    beneficiary_id: 'creator-3',
    visibility_status: 'public',
  },
]

export const demoGoals: Goal[] = [
  {
    id: 'goal-1',
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    title: 'New Drawing Tablet',
    description: 'Saving up for a Wacom Cintiq to take my digital illustrations to the next level.',
    target_amount: 500,
    current_progress_amount: 312,
    is_completed: false,
  },
  {
    id: 'goal-2',
    created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    title: 'Print Run: Botanical Zine',
    description: 'Fund a limited physical print run of 100 copies of the botanical zine.',
    target_amount: 800,
    current_progress_amount: 800,
    is_completed: true,
  },
  {
    id: 'goal-3',
    created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    user_id: 'demo-user-id',
    title: 'Studio Setup Fund',
    description: 'Building a dedicated creative studio space — lighting, desk, and storage for materials.',
    target_amount: 2000,
    current_progress_amount: 485,
    is_completed: false,
  },
]

export const demoComments: Comment[] = [
  {
    id: 'comment-1',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
    user_id: 'creator-1',
    post_id: 'post-1',
    body: 'These are absolutely stunning! The details on the petals are incredible.',
  },
  {
    id: 'comment-2',
    created_at: new Date(Date.now() - 1.5 * 86400000).toISOString(),
    user_id: 'creator-3',
    post_id: 'post-1',
    body: 'Nature is the best muse. Lovely work.',
  },
  {
    id: 'comment-3',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
    user_id: 'creator-4',
    post_id: 'post-2',
    body: 'Congratulations on hitting the goal! Cannot wait for the finished zine.',
  },
]

export const demoReviews: Review[] = [
  {
    id: 'review-1',
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    user_id: 'creator-1',
    product_id: 'product-1',
    message: 'Beautiful illustrations. The line-art versions are perfect for my greeting cards project.',
    rate: 5,
  },
  {
    id: 'review-2',
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
    user_id: 'creator-3',
    product_id: 'product-2',
    message: 'Such a thoughtful zine. The behind-the-scenes sketches are my favorite part.',
    rate: 5,
  },
  {
    id: 'review-3',
    created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    user_id: 'creator-4',
    product_id: 'product-3',
    message: 'Great quality samples. The vinyl crackle loops are exactly what I needed.',
    rate: 4,
  },
]

export const demoNotifications: Notification[] = [
  {
    id: 'notif-1',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
    type: 'donation',
    payment_id: 'pay-1',
    post_id: null,
    recipient_user_id: 'demo-user-id',
    is_read: false,
  },
  {
    id: 'notif-2',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
    type: 'comment',
    payment_id: null,
    post_id: 'post-1',
    recipient_user_id: 'demo-user-id',
    is_read: false,
  },
  {
    id: 'notif-3',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    type: 'donation',
    payment_id: 'pay-2',
    post_id: null,
    recipient_user_id: 'demo-user-id',
    is_read: true,
  },
  {
    id: 'notif-4',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    type: 'like',
    payment_id: null,
    post_id: 'post-2',
    recipient_user_id: 'demo-user-id',
    is_read: true,
  },
  {
    id: 'notif-5',
    created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
    type: 'follow',
    payment_id: null,
    post_id: null,
    recipient_user_id: 'demo-user-id',
    is_read: true,
  },
]

export const demoFollows: Follow[] = [
  {
    id: 'follow-1',
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    follower_id: 'demo-user-id',
    following_id: 'creator-1',
  },
  {
    id: 'follow-2',
    created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    follower_id: 'demo-user-id',
    following_id: 'creator-2',
  },
  {
    id: 'follow-3',
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    follower_id: 'demo-user-id',
    following_id: 'creator-3',
  },
]

export const getSampleAIResponse = (message: string): string => {
  const lower = message.toLowerCase()

  if (lower.includes('bio') || lower.includes('about')) {
    return 'Here\'s a suggestion for your bio:\n\n"Creative soul with a passion for turning everyday moments into art. I share my process, my inspirations, and the occasional happy accident. Join me on this journey — your support means the world."'
  }

  if (lower.includes('thank') || lower.includes('gratitude')) {
    return 'Here\'s a heartfelt thank-you message:\n\n"Your generosity fuels everything I create. Every donation, no matter the size, reminds me that this work matters. Thank you for believing in what I do — I couldn\'t do it without you."'
  }

  if (lower.includes('product') || lower.includes('description')) {
    return 'Here\'s a polished product description:\n\n"Crafted with care and attention to detail, this digital resource is designed to inspire and empower your own creative projects. Instant download, lifetime access, and made with love."'
  }

  return 'I\'m your AI writing assistant! I can help you craft:\n\n- A compelling bio for your creator page\n- A heartfelt thank-you message for your supporters\n- Engaging product descriptions\n\nJust tell me what you\'d like help with, and I\'ll suggest something that feels authentic to your voice.'
}
