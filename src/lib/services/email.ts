/**
 * Email Service using Resend
 * 
 * Handles transactional emails for alerts, notifications, and user communications
 */

import { Resend } from 'resend'

// Initialize Resend client
const resend = new Resend(process.env.RESEND_API_KEY)

// Types
export interface EmailResult {
  success: boolean
  id?: string
  error?: string
}

export interface AlertEmailData {
  userName: string
  alertName: string
  items: {
    title: string
    currentPrice: number
    predictedPrice: number
    savings: number
    url: string
    platform: string
  }[]
}

export interface WelcomeEmailData {
  userName: string
  email: string
}

export interface AuctionEndingEmailData {
  userName: string
  auctionTitle: string
  currentPrice: number
  predictedPrice: number
  endTime: string
  url: string
}

// Email templates
const FROM_EMAIL = 'BidSmart <notifications@bidsmart.com>'
const REPLY_TO = 'support@bidsmart.com'

/**
 * Send welcome email to new users
 */
export async function sendWelcomeEmail(data: WelcomeEmailData): Promise<EmailResult> {
  try {
    const { data: result, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: data.email,
      replyTo: REPLY_TO,
      subject: 'Welcome to BidSmart! 🎉',
      html: generateWelcomeEmailHtml(data),
    })
    
    if (error) throw error
    
    return { success: true, id: result?.id }
  } catch (error) {
    console.error('Welcome email error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email',
    }
  }
}

/**
 * Send price alert email
 */
export async function sendAlertEmail(
  email: string,
  data: AlertEmailData
): Promise<EmailResult> {
  try {
    const { data: result, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      replyTo: REPLY_TO,
      subject: `🔔 Price Alert: ${data.items.length} item(s) found for "${data.alertName}"`,
      html: generateAlertEmailHtml(data),
    })
    
    if (error) throw error
    
    return { success: true, id: result?.id }
  } catch (error) {
    console.error('Alert email error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email',
    }
  }
}

/**
 * Send auction ending reminder
 */
export async function sendAuctionEndingEmail(
  email: string,
  data: AuctionEndingEmailData
): Promise<EmailResult> {
  try {
    const { data: result, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      replyTo: REPLY_TO,
      subject: `⏰ Auction Ending Soon: ${data.auctionTitle}`,
      html: generateAuctionEndingEmailHtml(data),
    })
    
    if (error) throw error
    
    return { success: true, id: result?.id }
  } catch (error) {
    console.error('Auction ending email error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email',
    }
  }
}

/**
 * Send weekly digest email
 */
export async function sendWeeklyDigestEmail(
  email: string,
  data: {
    userName: string
    analysesCount: number
    totalSaved: number
    topDeals: { title: string; savings: number }[]
    marketTrends: { category: string; change: number }[]
  }
): Promise<EmailResult> {
  try {
    const { data: result, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      replyTo: REPLY_TO,
      subject: '📊 Your Weekly BidSmart Report',
      html: generateWeeklyDigestHtml(data),
    })
    
    if (error) throw error
    
    return { success: true, id: result?.id }
  } catch (error) {
    console.error('Weekly digest email error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email',
    }
  }
}

// HTML Template Generators

function generateWelcomeEmailHtml(data: WelcomeEmailData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background-color: #111111; border-radius: 16px; padding: 40px; border: 1px solid #262626;">
      <!-- Logo -->
      <div style="text-align: center; margin-bottom: 32px;">
        <div style="display: inline-block; background-color: #22c55e; border-radius: 12px; padding: 12px;">
          <span style="font-size: 24px;">🔨</span>
        </div>
        <h1 style="color: #ffffff; font-size: 28px; margin: 16px 0 0 0;">Welcome to BidSmart!</h1>
      </div>
      
      <!-- Content -->
      <p style="color: #a1a1aa; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
        Hi ${data.userName},
      </p>
      <p style="color: #a1a1aa; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
        Thanks for joining BidSmart! You now have access to AI-powered auction price predictions 
        that will help you make smarter bids and bigger profits.
      </p>
      
      <!-- Features -->
      <div style="background-color: #1a1a1a; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0; font-size: 18px;">Here's what you can do:</h3>
        <ul style="color: #a1a1aa; margin: 0; padding-left: 20px; line-height: 1.8;">
          <li>📊 Get instant price predictions for any auction</li>
          <li>🎯 Receive personalized bidding strategies</li>
          <li>📈 View comparable sales data</li>
          <li>⏰ Never miss an underpriced item</li>
        </ul>
      </div>
      
      <!-- CTA -->
      <div style="text-align: center; margin-top: 32px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/analyze" 
           style="display: inline-block; background-color: #22c55e; color: #0a0a0a; text-decoration: none; 
                  padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
          Analyze Your First Auction
        </a>
      </div>
      
      <!-- Footer -->
      <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #262626; text-align: center;">
        <p style="color: #71717a; font-size: 14px; margin: 0;">
          Questions? Reply to this email or visit our <a href="${process.env.NEXT_PUBLIC_APP_URL}/help" style="color: #22c55e;">Help Center</a>
        </p>
      </div>
    </div>
  </div>
</body>
</html>
  `
}

function generateAlertEmailHtml(data: AlertEmailData): string {
  const itemsHtml = data.items.map(item => `
    <div style="background-color: #1a1a1a; border-radius: 12px; padding: 20px; margin-bottom: 16px;">
      <h4 style="color: #ffffff; margin: 0 0 12px 0; font-size: 16px;">${item.title}</h4>
      <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
        <div>
          <p style="color: #71717a; font-size: 12px; margin: 0;">Current Price</p>
          <p style="color: #ffffff; font-size: 18px; font-weight: 600; margin: 4px 0 0 0;">$${item.currentPrice.toLocaleString()}</p>
        </div>
        <div>
          <p style="color: #71717a; font-size: 12px; margin: 0;">Predicted Value</p>
          <p style="color: #a1a1aa; font-size: 18px; font-weight: 600; margin: 4px 0 0 0;">$${item.predictedPrice.toLocaleString()}</p>
        </div>
        <div>
          <p style="color: #71717a; font-size: 12px; margin: 0;">Potential Savings</p>
          <p style="color: #22c55e; font-size: 18px; font-weight: 600; margin: 4px 0 0 0;">$${item.savings.toLocaleString()}</p>
        </div>
      </div>
      <a href="${item.url}" style="display: inline-block; background-color: #22c55e; color: #0a0a0a; 
         text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: 600; font-size: 14px;">
        View on ${item.platform}
      </a>
    </div>
  `).join('')

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background-color: #111111; border-radius: 16px; padding: 40px; border: 1px solid #262626;">
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 32px;">
        <span style="font-size: 48px;">🔔</span>
        <h1 style="color: #ffffff; font-size: 24px; margin: 16px 0 8px 0;">Price Alert Triggered!</h1>
        <p style="color: #a1a1aa; margin: 0;">Alert: "${data.alertName}"</p>
      </div>
      
      <!-- Items -->
      <p style="color: #a1a1aa; font-size: 16px; margin: 0 0 24px 0;">
        Hi ${data.userName}, we found ${data.items.length} item(s) matching your alert:
      </p>
      
      ${itemsHtml}
      
      <!-- Footer -->
      <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #262626; text-align: center;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/alerts" style="color: #22c55e; text-decoration: none; font-size: 14px;">
          Manage your alerts
        </a>
      </div>
    </div>
  </div>
</body>
</html>
  `
}

function generateAuctionEndingEmailHtml(data: AuctionEndingEmailData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background-color: #111111; border-radius: 16px; padding: 40px; border: 1px solid #262626;">
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 32px;">
        <span style="font-size: 48px;">⏰</span>
        <h1 style="color: #ffffff; font-size: 24px; margin: 16px 0 8px 0;">Auction Ending Soon!</h1>
      </div>
      
      <p style="color: #a1a1aa; font-size: 16px; margin: 0 0 24px 0;">
        Hi ${data.userName}, an auction you're watching is ending soon:
      </p>
      
      <!-- Auction Details -->
      <div style="background-color: #1a1a1a; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0; font-size: 18px;">${data.auctionTitle}</h3>
        <div style="margin-bottom: 16px;">
          <p style="color: #71717a; font-size: 12px; margin: 0;">Ends at</p>
          <p style="color: #ef4444; font-size: 20px; font-weight: 600; margin: 4px 0 0 0;">${new Date(data.endTime).toLocaleString()}</p>
        </div>
        <div style="display: flex; gap: 24px;">
          <div>
            <p style="color: #71717a; font-size: 12px; margin: 0;">Current Price</p>
            <p style="color: #ffffff; font-size: 18px; font-weight: 600; margin: 4px 0 0 0;">$${data.currentPrice.toLocaleString()}</p>
          </div>
          <div>
            <p style="color: #71717a; font-size: 12px; margin: 0;">Predicted Final</p>
            <p style="color: #22c55e; font-size: 18px; font-weight: 600; margin: 4px 0 0 0;">$${data.predictedPrice.toLocaleString()}</p>
          </div>
        </div>
      </div>
      
      <!-- CTA -->
      <div style="text-align: center;">
        <a href="${data.url}" style="display: inline-block; background-color: #22c55e; color: #0a0a0a; 
           text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
          View Auction
        </a>
      </div>
    </div>
  </div>
</body>
</html>
  `
}

function generateWeeklyDigestHtml(data: {
  userName: string
  analysesCount: number
  totalSaved: number
  topDeals: { title: string; savings: number }[]
  marketTrends: { category: string; change: number }[]
}): string {
  const dealsHtml = data.topDeals.map(deal => `
    <li style="color: #a1a1aa; margin-bottom: 8px;">
      ${deal.title} - <span style="color: #22c55e;">saved $${deal.savings.toLocaleString()}</span>
    </li>
  `).join('')

  const trendsHtml = data.marketTrends.map(trend => `
    <li style="color: #a1a1aa; margin-bottom: 8px;">
      ${trend.category}: <span style="color: ${trend.change >= 0 ? '#22c55e' : '#ef4444'};">
        ${trend.change >= 0 ? '+' : ''}${trend.change}%
      </span>
    </li>
  `).join('')

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background-color: #111111; border-radius: 16px; padding: 40px; border: 1px solid #262626;">
      <div style="text-align: center; margin-bottom: 32px;">
        <span style="font-size: 48px;">📊</span>
        <h1 style="color: #ffffff; font-size: 24px; margin: 16px 0 0 0;">Your Weekly Report</h1>
      </div>
      
      <p style="color: #a1a1aa; font-size: 16px; margin: 0 0 24px 0;">
        Hi ${data.userName}, here's your BidSmart activity this week:
      </p>
      
      <!-- Stats -->
      <div style="display: flex; gap: 16px; margin-bottom: 24px;">
        <div style="flex: 1; background-color: #1a1a1a; border-radius: 12px; padding: 20px; text-align: center;">
          <p style="color: #71717a; font-size: 12px; margin: 0;">Analyses</p>
          <p style="color: #ffffff; font-size: 28px; font-weight: 700; margin: 8px 0 0 0;">${data.analysesCount}</p>
        </div>
        <div style="flex: 1; background-color: #1a1a1a; border-radius: 12px; padding: 20px; text-align: center;">
          <p style="color: #71717a; font-size: 12px; margin: 0;">Total Saved</p>
          <p style="color: #22c55e; font-size: 28px; font-weight: 700; margin: 8px 0 0 0;">$${data.totalSaved.toLocaleString()}</p>
        </div>
      </div>
      
      <!-- Top Deals -->
      ${data.topDeals.length > 0 ? `
      <div style="background-color: #1a1a1a; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0; font-size: 16px;">🏆 Your Best Deals</h3>
        <ul style="margin: 0; padding-left: 20px;">${dealsHtml}</ul>
      </div>
      ` : ''}
      
      <!-- Market Trends -->
      <div style="background-color: #1a1a1a; border-radius: 12px; padding: 20px;">
        <h3 style="color: #ffffff; margin: 0 0 16px 0; font-size: 16px;">📈 Market Trends</h3>
        <ul style="margin: 0; padding-left: 20px;">${trendsHtml}</ul>
      </div>
      
      <!-- CTA -->
      <div style="text-align: center; margin-top: 32px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/trends" style="color: #22c55e; text-decoration: none; font-size: 14px;">
          View Full Market Report →
        </a>
      </div>
    </div>
  </div>
</body>
</html>
  `
}
