import { explain, type Explainer } from "@/lib/explain";

/** Launch-specific notes for items that used to share the fallback paragraphs. Facts stay inside each source. */
export const launchExplainers: Record<string, Explainer> = {
  "dv360-spotify-audiences": explain({
    oneLine: "Display & Video 360 buyers in the United States and India can run Spotify video and audio with Google audiences.",
    whatItIs:
      "Google’s November 2026 Marketing Platform drop adds Spotify as inventory DV360 can buy. The formats named are video and audio, and the audiences are Google’s. The countries named are the United States and India.",
    onPlatform: "The buy sits in Display & Video 360. Google does not name a Spotify country beyond the United States and India in this drop.",
    agencies: "If the client already buys in DV360 and the plan needs Spotify, check the seat is in the United States or India before you add the line.",
    brands: "Ask whether your DV360 account buys in the United States or India. Those are the two markets this Spotify opening names.",
    amplify: "Run the Spotify video or audio from the DV360 campaign that already uses Google audiences, and compare it with that audience off Spotify.",
  }),
  "dv360-pinterest-inventory": explain({
    oneLine: "DV360 can buy Pinterest video and display, which Google calls premium inventory next to high-intent Pinterest audiences.",
    whatItIs:
      "The same November 2026 Marketing Platform drop adds programmatic Pinterest inventory inside Display & Video 360. The post does not name the countries.",
    onPlatform: "Buying is in DV360, against Pinterest video and display. Country availability is not in the post.",
    agencies: "Add Pinterest as a DV360 inventory source only after the seat can see it. Do not write a country onto the plan from this post.",
    brands: "This is the route for Pinterest inventory bought from the Google stack. The post does not say it is switched on in every country.",
    amplify: "Keep the existing Pinterest buy in place while you test the DV360 route, so you can see whether the Google audience changes the result.",
  }),
  "dv360-loblaw-canada": explain({
    oneLine: "Loblaw Advance audiences and closed-loop SKU measurement are in DV360’s Commerce Media Suite for Canada.",
    whatItIs:
      "Google’s November 2026 drop puts Loblaw shopper audiences into the Commerce Media Suite. The suite already includes retailers the post names, such as Walmart and Costco. This addition is for Canada.",
    onPlatform: "It is a Canada commerce-media connection inside Display & Video 360, not a new ad product on Loblaw’s own site.",
    agencies: "Use it on a Canada plan that needs grocery-shopper audiences and a SKU read, when the buying is already in DV360.",
    brands: "If you sell through Loblaw in Canada, ask for the Advance audience and the closed-loop SKU measurement. The post does not publish a sales lift.",
    amplify: "Pair the Loblaw audience with a DV360 campaign you already measure, and judge it on the SKU result rather than on a click.",
  }),
  "meta-product-showcase-default": explain({
    oneLine: "From Marketing API v27.0, Meta may turn Product showcase on unless the advertiser opts out.",
    whatItIs:
      "Meta for Developers says Product showcase can be enabled by default. Opting out means setting product extensions enroll status to OPT_OUT. New Sales ad sets aimed at specific phones also default to other mobile devices unless that is switched off.",
    onPlatform: "Both defaults are Marketing API v27.0 behaviour. The developer post does not name countries.",
    agencies: "Check live Sales ad sets for Product showcase and for the extra phone devices before you tell a client the placement mix is unchanged.",
    brands: "If you do not want a product unit added to the ad, the enroll status has to be OPT_OUT. Leaving it unset can turn the unit on.",
    amplify: "Compare a showcase-on ad with an opted-out ad on the same catalogue, and switch off the other mobile devices if the brief is one phone.",
  }),
  "amazon-uk-geographic-insights": explain({
    oneLine: "UK advertisers get a map of regional Amazon Ads performance, plus UK Prime Video news in the same upfront.",
    whatItIs:
      "About Amazon UK’s 2026 upfront says Geographic Insights and Activation is available to UK advertisers. The same note covers location-based interactive video ads on Prime Video, planned by the end of 2026, and Prime Video joining Barb CFlight measurement in the UK.",
    onPlatform: "The map is an Amazon Ads tool for the UK. The Prime Video lines in this post are UK as well.",
    agencies: "Use the map when a UK plan needs a regional split. Treat the interactive Prime Video ads as planned by the end of 2026, not as live on the day of the post.",
    brands: "Geographic Insights is the piece for UK Amazon advertisers. Barb CFlight is about Prime Video measurement, not about search ads.",
    amplify: "Read the regional map against the UK campaign you already run, and keep the Prime Video measurement change in the TV plan.",
  }),
  "microsoft-bing-ai-overview-ads": explain({
    oneLine: "Ads can sit beside Bing AI Overviews through campaigns you already run, in every Microsoft Advertising market except China.",
    whatItIs:
      "Microsoft’s November 2026 post says the placement works with existing campaigns, including Performance Max and AI Max. No separate campaign type is required. China is the exception Microsoft names.",
    onPlatform: "The ads use Microsoft Advertising campaigns that are already live. Microsoft does not ask for a new campaign type for this placement.",
    agencies: "Do not build a separate AI Overview campaign from this post. A China-only account is the case Microsoft excludes.",
    brands: "Ask whether your current Performance Max or AI Max campaigns are eligible. The post says the placement comes with campaigns you already run.",
    amplify: "Leave the campaign structure as it is and watch whether the AI Overview placement shows up in the reporting you already use.",
  }),
  "chatgpt-ads-expands-26-countries": explain({
    oneLine: "OpenAI says ChatGPT ads now reach 89 countries after adding 26, and they stay on Free and Go.",
    whatItIs:
      "The 21 October 2026 OpenAI post is a country expansion. Plus, Pro, and Enterprise stay ad-free. Buying is through technology partners or self-serve Ads Manager. OpenAI names examples, not the full list of 89.",
    onPlatform: "Ads remain on the Free and Go plans. The missing country names are not in the post, so a plan should not fill them in.",
    agencies: "Confirm the country you need is one of the 89 before you sell it. The headline number is not itself a country list.",
    brands: "Customers on Plus, Pro, or Enterprise are still not shown these ads. The expansion does not change that.",
    amplify: "Buy through the partner or Ads Manager route you already have, and keep the reach story limited to Free and Go.",
  }),
  "dv360-vertical-video": explain({
    oneLine: "DV360 can buy and measure vertical video across publishers in one workflow, with Gemini in the buying Google describes.",
    whatItIs:
      "Google’s 28 September 2026 post calls this Vertical Video Unification. It covers buying, execution, and full-funnel measurement. The post does not name the countries included.",
    onPlatform: "The workflow is inside Display & Video 360, across publishers, rather than a deal with one new publisher. Country availability is not stated.",
    agencies: "Brief it as one vertical-video workflow in DV360. Do not add a market list the post does not give.",
    brands: "Ask which of your publishers’ vertical video can be bought this way, and which creative it expects. The post does not publish a spec sheet.",
    amplify: "Move a vertical-video buy you currently split across publishers into the unified workflow and compare the measurement Google describes.",
  }),
  "pinterest-visual-search-ads": explain({
    oneLine: "Advertisers can bid to be a top response in Pinterest visual search, in a beta across Pinterest ad markets.",
    whatItIs:
      "The unit sits in search results and Pin closeups. It supports lower-funnel objectives and works with Performance+. The 17 September 2026 post says the beta is for eligible advertisers in all Pinterest ad markets, and it does not name those markets.",
    onPlatform: "It is a Pinterest search and closeup placement, tied to Performance+. “All ad markets” is Pinterest’s phrase. The country list is not printed.",
    agencies: "Treat eligibility as a beta flag on the account. The announcement does not say every advertiser in every country you can name.",
    brands: "Use it when people search visually for the product. It is described as a lower-funnel unit, not as a home-feed awareness buy.",
    amplify: "Attach it to a Performance+ campaign you already run, and bid for the top response on searches the product can answer.",
  }),
  "google-lsa-home-listings": explain({
    oneLine: "Richer Local Services Ads for home listings are in all 50 US states after a limited pilot.",
    whatItIs:
      "Google’s 11 June 2026 post says the ad can show price, images, and home features through a HouseCanary data partnership. Buyers can call, message, or book an agent. Existing Local Services agents are included automatically.",
    onPlatform: "This is a Local Services Ads format in Google Ads for the United States. The post says all 50 states.",
    agencies: "US agents who already run Local Services Ads are included, according to Google. Do not add a country outside the United States from this post.",
    brands: "If you already advertise with Local Services Ads, Google says the richer listing unit is on without a separate signup.",
    amplify: "Check the call, message, and booking actions on the listing ads you already run, and confirm the HouseCanary fields match the homes you have.",
  }),
  "youtube-demand-gen-may-2026": explain({
    oneLine: "Demand Gen’s May 2026 update adds creative tools, Google Maps inventory, and checkout links in nine markets the post does not name.",
    whatItIs:
      "Google and YouTube describe multimodal video creation in Asset Studio, a way to boost creator partnership videos inside Demand Gen setup, new Maps inventory, and product feeds on more surfaces, including automotive.",
    onPlatform: "The changes sit in YouTube Demand Gen. Checkout links expand to nine markets, and those markets are not listed.",
    agencies: "Separate the creative tools from checkout links. The post does not restrict the tools to nine markets, and it does not name the nine.",
    brands: "The creator boost inside Demand Gen setup is the piece to ask for if you already work with creators. Checkout only helps if your market is one of the nine, which this post does not say.",
    amplify: "Boost a creator video you already have inside the Demand Gen campaign, and turn on Maps only if the brief needs a map placement.",
  }),
  "google-conversational-discovery-ads": explain({
    oneLine: "Google is testing two Sponsored formats inside AI Mode, each with a Gemini-written explainer beside the advertiser’s creative.",
    whatItIs:
      "Conversational Discovery ads and Highlighted Answers are tests. Both stay labeled Sponsored. The 20 May 2026 Marketing Live post does not say which countries are in the test.",
    onPlatform: "They appear inside AI Mode. The Gemini text is separate from the creative the advertiser supplies. Country coverage is not stated.",
    agencies: "Do not put either format on a media plan as generally available. The post calls them tests and withholds the country list.",
    brands: "The Gemini explainer is not your copy. Read it before you approve a test, because it sits next to the creative you supplied.",
    amplify: "If the account is invited in, run the test beside the search campaign you already measure and keep the Sponsored label in the review.",
  }),
  "youtube-brandcast-2026": explain({
    oneLine: "Brandcast 2026 adds moment sponsorships, a masthead with extra videos, TV checkout, and a boost for videos that already tag the product.",
    whatItIs:
      "Custom Sponsorships use AI to surface videos around a moment the brand chooses. Masthead with Custom Content Shelf lets a brand curate extra videos next to the hero. Buy with Google Pay is a two-click checkout on the TV. Affiliate Partnerships Boost amplifies organic videos that already tag the product.",
    onPlatform: "These are YouTube advertising updates from the 13 May 2026 Brandcast post. The post does not name countries.",
    agencies: "Split sponsorship, masthead, TV checkout, and the affiliate boost into different lines. None of them has a country list in this post.",
    brands: "TV checkout matters if the sale can finish on a television with Google Pay. The affiliate boost only applies to videos that already tag the product.",
    amplify: "Use the boost on organic videos that already mention the product, and use the masthead shelf when you have more than the hero to show.",
  }),
  "openai-ads-manager-cpc": explain({
    oneLine: "Advertisers can buy ChatGPT ads in a beta Ads Manager and pay per click, alongside the earlier cost-per-thousand option.",
    whatItIs:
      "OpenAI’s 5 May 2026 post says buying is through partners or the beta self-serve Ads Manager. You pay when someone clicks if you choose CPC. OpenAI also says it has launched a Conversions API and pixel measurement, and that conversations are not shared.",
    onPlatform: "The controls are in ChatGPT’s ads buying tools. The post does not name the countries for this beta.",
    agencies: "Choose CPC when the price should be the click, and keep CPM if that is the deal you already have. Do not brief a country from this post.",
    brands: "The measurement OpenAI names is the Conversions API and the pixel. The conversation itself is not shared, so the report will not include what people typed.",
    amplify: "Point the pixel at the conversion you already count, then test CPC against the CPM buy on that same action.",
  }),
  "google-ai-max-for-shopping": explain({
    oneLine: "Existing Shopping campaigns can take a one-click AI Max upgrade that uses the Merchant Center feed.",
    whatItIs:
      "Google’s 30 April 2026 post says the upgrade adds text customization, final URL expansion, and an automatic choice between text and Shopping formats. Final URL expansion can be turned off so delivery stays on Shopping ads.",
    onPlatform: "It is an upgrade on a Shopping campaign in Google Ads, fed by Merchant Center. The post does not name countries.",
    agencies: "Turn final URL expansion off when the brief is to stay on the Shopping format. The upgrade does not have to send people to new pages.",
    brands: "You need a Merchant Center feed. The post does not say the upgrade creates a feed you do not already have.",
    amplify: "Upgrade one Shopping campaign, leave another as it is, and compare them with URL expansion on and off.",
  }),
  "microsoft-ai-max-offer-highlights": explain({
    oneLine: "Microsoft’s May 2026 open pilot is AI Max for Search, with Offer Highlights for English-speaking retail and a closed audience pilot in the United States and Canada.",
    whatItIs:
      "AI Max for Search covers broader query matching, asset personalization, and URL routing. Offer Highlights promote a product difference, such as free shipping, inside Copilot. Audience generation is a prompt-to-audience tool in a closed pilot.",
    onPlatform:
      "AI Max is an open pilot. Offer Highlights is for retail in English-speaking markets. Audience generation is limited to the United States and Canada. That split is from the 21 April 2026 post.",
    agencies: "Write the market on each line the way Microsoft wrote it. The three products are not one global switch.",
    brands: "Offer Highlights is the one to ask about when you have a concrete offer, such as free shipping, in an English-speaking retail market. The audience tool is a separate closed pilot.",
    amplify: "Pilot AI Max on a search campaign you already run, and test Offer Highlights only where that offer is true.",
  }),
  "tiktok-newfronts-high-impact-formats": explain({
    oneLine: "TikTok’s 2026 NewFronts post adds Logo Takeover, Prime Time, and TopReach, in a note framed for the US.",
    whatItIs:
      "Logo Takeover brands the moment someone opens the app. Prime Time can serve up to three sequential ads from one advertiser to the same person inside 15 minutes. TopReach packages TopView and TopFeed as one buy aimed at a single day’s reach.",
    onPlatform: "These are TikTok formats from the 24 March 2026 US-framed NewFronts post. A wider country list is not included.",
    agencies: "Plan the open, the 15-minute sequence, and the one-day reach as three lines, and keep them on the US until another source says more.",
    brands: "Prime Time is up to three of your own ads in 15 minutes. Ask whether that frequency fits the day you have in mind.",
    amplify: "Use TopReach when the job is one day’s reach, and Logo Takeover when the job is the first screen of the session.",
  }),
  "youtube-vrc-non-skip": explain({
    oneLine: "Non-skip YouTube ads are generally available worldwide in Google Ads and Display & Video 360.",
    whatItIs:
      "Google’s 2 March 2026 post says the format is built for CTV. Google AI chooses among 6-second bumpers, 15-second ads, and 30-second CTV-only non-skips. The point of the format is that the message plays through.",
    onPlatform: "Buying is in Google Ads and in DV360. Google says general availability is global.",
    agencies: "Brief the three lengths as a set Google may choose between, not as one 30-second you can force from this description.",
    brands: "Use it when the message has to play through on a television. The post does not promise a completion rate.",
    amplify: "Point it at the CTV campaign you already run, and watch which of the three lengths is served.",
  }),
  "tiktok-europe-streaming-ads": explain({
    oneLine: "Entertainment advertisers in Europe get Streaming Ads on Smart+ and a New Title Launch format, announced around the Berlinale.",
    whatItIs:
      "TikTok’s 12 February 2026 note adds two performance formats. Streaming Ads can use a four-title video carousel and a media card. New Title Launch is aimed at premieres, subscriptions, and ticket sales.",
    onPlatform: "Streaming Ads run on Smart+. The announcement is for Europe. The post does not list each European country.",
    agencies: "Limit the brief to entertainment advertisers, which is who TikTok names, and to Europe rather than one city.",
    brands: "New Title Launch fits a premiere, a subscription, or ticket sales. Streaming Ads is the format with the carousel and the media card.",
    amplify: "Run Streaming Ads in the Smart+ campaign you already use for titles, and keep New Title Launch for the week of a premiere.",
  }),
  "chatgpt-ads-us-test": explain({
    oneLine: "OpenAI started testing labeled ads in ChatGPT for logged-in adults on Free and Go in the United States.",
    whatItIs:
      "The 9 February 2026 post says Plus, Pro, Business, Enterprise, and Education do not get ads. Ads are separated from the answer and do not change it. Advertisers receive aggregate results, not the chat. Accounts believed to be under 18 are kept clear.",
    onPlatform: "This is the United States test on Free and Go. It is earlier than the later country expansion, and it names one country.",
    agencies: "Leave paid ChatGPT plans out of the reach. The test also keeps ads off accounts OpenAI believes are under 18.",
    brands: "You receive aggregate results. The post says the chat is not part of what advertisers get.",
    amplify: "Measure the test on the aggregate result OpenAI reports, and do not plan as if the answer itself was rewritten.",
  }),
  "meta-threads-ads-all-markets": explain({
    oneLine: "Image, video, and carousel ads can run in the Threads feed for users in all markets.",
    whatItIs:
      "Meta’s 21 January 2026 post says Threads can be added as a placement on Advantage+ and on manual campaigns. Meta said user delivery would begin the week after the announcement.",
    onPlatform: "The ads are a Threads feed placement inside Meta campaigns. Meta’s line for coverage is users in all markets.",
    agencies: "Add Threads on the Advantage+ or manual campaign you already traffic. Delivery was described as starting the following week, not the morning of the post.",
    brands: "The formats named are image, video, and carousel. The post does not add a Threads-only objective.",
    amplify: "Turn the placement on for a campaign that already has those formats, and compare Threads with the other placements in that campaign.",
  }),
  "reddit-max-campaigns-beta": explain({
    oneLine: "Reddit’s Max beta automates targeting, creative, placements, and budget for traffic and conversion campaigns.",
    whatItIs:
      "The 5 January 2026 Reddit, Inc. post says you create one by choosing Traffic or Conversions in Advanced Create. The beta opened to select advertisers. The post does not name countries.",
    onPlatform: "Max lives in Reddit Ads Manager, under Advanced Create. It is a beta for selected accounts.",
    agencies: "Only promise Max if the account can see it. The post does not say every advertiser, and it does not name a country.",
    brands: "The objectives named are traffic and conversions. This post does not describe Max as an awareness product.",
    amplify: "If the account is in the beta, run Max beside a traffic or conversion campaign you built yourself so you can see what changed.",
  }),
  "amazon-sponsored-products-video": explain({
    oneLine: "In the United States, Sponsored Products can show one to five feature videos per product, with up to three thumbnails.",
    whatItIs:
      "Amazon’s unBoxed 2025 page says advertisers upload the videos, each with a short description, inside existing Sponsored Products campaigns. Shoppers can see up to three thumbnails picked from the query and browsing history. AdExchanger’s report from the show dates it to 11 November 2025.",
    onPlatform: "This is a creative addition to Sponsored Products in the United States. It is not a new campaign type, and it is not Sponsored Brands.",
    agencies: "Upload the videos on products you already advertise with Sponsored Products in the United States. Do not open another campaign type for it.",
    brands: "Each product can have one to five videos. The shopper may see up to three thumbnails, not all five at once.",
    amplify: "Add the videos to the US Sponsored Products campaign you already run, and watch which thumbnails are picked for the queries that matter.",
  }),
  "amazon-sponsored-brands-rsov": explain({
    oneLine: "Brands can reserve top of search on their own branded keywords at a fixed price, in self-serve. Amazon’s early pilot write-up is US data.",
    whatItIs:
      "Sponsored Brands reserve share of voice can use video, a logo, headlines, Brand Store links, or collections. The source is Amazon’s unBoxed 2025 page. The pilot data Amazon discusses is from the United States.",
    onPlatform: "It is a self-serve Sponsored Brands reservation on branded keywords. Other countries are not established by the US pilot write-up.",
    agencies: "Price it as a fixed reservation on the brand’s own keywords, not as another auction line, and keep the case on the United States.",
    brands: "This holds the top of search for your brand terms. The page does not say you can reserve a competitor’s name.",
    amplify: "Reserve the branded terms you already defend, using the creative Amazon lists: video, logo, headlines, Brand Store, or collections.",
  }),
  "amazon-ads-prompts": explain({
    oneLine: "A US open beta lets Sponsored Products and Sponsored Brands prompt a shopper into Rufus or an on-page answer. Authors and publishers are excluded.",
    whatItIs:
      "Amazon’s unBoxed 2025 prompts page says existing US campaigns are enrolled. Prompts appear on search results and product pages. The page does not give a day in November 2025.",
    onPlatform: "Enrollment is on campaigns that already exist in the United States. Authors and publishers are excluded. Other countries are not on the page.",
    agencies: "US product brands may already be enrolled. Authors and publishers are out, on the wording of this page.",
    brands: "You do not start a new campaign for the prompt. Amazon says existing Sponsored Products and Sponsored Brands campaigns in the US are enrolled.",
    amplify: "Read the prompts on your own product pages before you judge the beta, and keep authors and publishers off it.",
  }),
  "pinterest-top-of-search": explain({
    oneLine: "Pinterest is testing ads in the top ten search results and in Related Pins, across monetised markets it does not list by name.",
    whatItIs:
      "The 25 September 2025 newsroom post says catalogues can appear in a brand-exclusive unit. The same post says local inventory ads are available in shopping markets. Neither list of markets is printed.",
    onPlatform: "Top of Search is a Pinterest beta. Local inventory is a separate line in the same post, for shopping markets.",
    agencies: "Do not turn “all monetised markets” into a country list. Check the account for the beta before you promise the placement.",
    brands: "The brand-exclusive unit needs a catalogue. Without one, that part of the post is not the piece to brief.",
    amplify: "Test the top-of-search placement on queries you already buy, and use local inventory only if the feed knows which store has the item.",
  }),
  "pinterest-where-to-buy": explain({
    oneLine: "Pinterest image and video ads can list several in-stock retailers for one CPG product, for advertisers in the United States and Canada.",
    whatItIs:
      "The 10 September 2025 newsroom post says the links are built with Pear Commerce, native in Ads Manager, and with MikMak for brands that already use it. Rollout is in the weeks after the announcement.",
    onPlatform: "The unit is an image or video ad for CPG. The markets named are the United States and Canada.",
    agencies: "Use Pear inside Ads Manager, or MikMak if the brand already runs it. Do not add a third country from this post.",
    brands: "The ad can show more than one shop. It only helps if those shops have the product in stock.",
    amplify: "Add the links to image or video ads you already run in the United States and Canada, and check the retailer list before you publish.",
  }),
  "linkedin-first-impression-and-ctv": explain({
    oneLine: "LinkedIn is selling the first ad a member sees, a reserved first slot in the feed, and CTV for buyers in the United States and Canada.",
    whatItIs:
      "The 3 June 2025 LinkedIn News post says First Impression Ads are full-screen vertical video reserved as the first ad that day. Reserved Ads can put Sponsored Content in the first feed slot. CTV is generally available for targeting buyers in the United States and Canada.",
    onPlatform: "CTV has a stated market: the United States and Canada. The post does not give a country list for First Impression.",
    agencies: "Put the United States and Canada on the CTV line only. Leave First Impression’s countries blank until LinkedIn names them.",
    brands: "First Impression is one video at the start of the member’s day. The reserved feed slot is Sponsored Content, which is a different placement.",
    amplify: "Use CTV when you need buyers in the United States or Canada, and use the reserved slot when you need the first position in the feed.",
  }),
  "tiktok-search-center": explain({
    oneLine: "TikTok is opening Search Center in Ads Manager, and a mid-funnel Brand Consideration buy, without a country list.",
    whatItIs:
      "The TikTok World 2025 post, dated 3 June 2025, describes Search Center as an AI workspace for keyword ideas, measurement, and creative. Brand Consideration is meant to move people from awareness to consideration.",
    onPlatform: "Search Center sits in TikTok Ads Manager. Brand Consideration is a separate buy in the same summit post. Countries are not published.",
    agencies: "Use Search Center to prepare keywords and creative. Do not tell a client which country it is live in from this post.",
    brands: "Brand Consideration is the buy if the job is the middle of the funnel. Search Center is the workspace, not itself an ad format.",
    amplify: "Build the keyword and creative set in Search Center, then run Brand Consideration against the awareness campaign you already have.",
  }),
  "reddit-dynamic-product-ads": explain({
    oneLine: "Reddit Dynamic Product Ads are generally available and match catalogue products using shopping signals from on and off Reddit.",
    whatItIs:
      "The 22 May 2025 Reddit for Business post says DPA is in Reddit Ads Manager and that catalogues can run to millions of products. A Smartly integration for planning DPA was in beta at the same time. Countries are not named.",
    onPlatform: "Buying is in Reddit Ads Manager. The Smartly piece is a planning integration that was in beta, not the ad unit itself.",
    agencies: "You need a catalogue. The post does not say DPA runs from a single image with no product feed.",
    brands: "“Millions of products” is the catalogue scale Reddit states. It is not a published campaign result.",
    amplify: "Connect the catalogue you already sell, run DPA in Ads Manager, and treat the Smartly integration as optional and still in beta at the time of the post.",
  }),
  "google-marketing-live-2025-ai-ads": explain({
    oneLine: "Google was expanding English ads in AI Overviews, testing English AI Mode ads in the US, and offering Peak Points in four English-speaking countries.",
    whatItIs:
      "The 21 May 2025 Google Ads Help note separates the three. AI Overviews were expanding on desktop and mobile in select countries, not fully listed. AI Mode was a test in the United States. Peak Points, a YouTube format, was in the United States, the United Kingdom, Canada, and Australia.",
    onPlatform: "Each surface has its own market line. The countries above are the ones the note names, and all three are described as English.",
    agencies: "Copy the market from the format you are buying. The US AI Mode test is not Peak Points’ four countries, and “select countries” for AI Overviews is not a full list.",
    brands: "Do not brief a non-English market from this note. English is the language Google states for all three.",
    amplify: "Test AI Mode only against a US English search campaign, and use Peak Points only in the four countries Google names.",
  }),
  "meta-newfronts-reels-trending": explain({
    oneLine: "At the 2025 NewFronts, Meta tested an ad after popular Reels and a partnership-ad header that features one partner.",
    whatItIs:
      "The 8 May 2025 Meta for Business post says Reels trending ads place an ad after popular creator Reels, including topical lineups. Partnership ads can feature one partner in the header on Facebook and Instagram. Meta also described Facebook Live partnership ads. Countries are not named.",
    onPlatform: "The Reels placement was a test. The header change is on Facebook and Instagram partnership ads. No country list is in the post.",
    agencies: "Call the Reels placement a test. Do not put it on a guaranteed plan from this note.",
    brands: "The single-partner header is what you can ask for on partnership ads. It is separate from the Reels test.",
    amplify: "If you already run partnership ads, ask for the one-partner header, and join the Reels test only if Meta offers it.",
  }),
  "google-ai-max-for-search": explain({
    oneLine: "Search campaigns get a one-click AI Max upgrade for broader matching, text customization, and final URL expansion.",
    whatItIs:
      "Google’s 6 May 2025 post lists controls for brand lists, locations of interest, asset removal, and URLs. Google said the beta would reach all advertisers globally later in May 2025.",
    onPlatform: "It is a suite on Search campaigns in Google Ads. “All advertisers globally later in May 2025” is the availability line in the post.",
    agencies: "Use brand lists and URL controls if the broader matching should stay inside the brief. The one click does not remove those controls.",
    brands: "Ask which part is on: matching, text, or the final URL. The controls are how you keep one of them off.",
    amplify: "Upgrade one Search campaign, keep the brand and URL controls tight, and compare it with a campaign you leave on the previous setup.",
  }),
  "dv360-newfront-2025": explain({
    oneLine: "DV360’s 2025 NewFront adds live CTV, including NFL Sunday Ticket on YouTube, new publisher integrations, and a commerce-media offer.",
    whatItIs:
      "The 5 May 2025 Google post includes a one-click curated CTV auction, direct integrations for Tubi, Spotify, and Roblox video, and a commerce and retail-media solution. YouTube access to that commerce solution was to follow later that summer.",
    onPlatform:
      "The products sit in Display & Video 360. The post cites US watch time and an expanded Netflix partnership in EMEA. It is not framed as a single-country launch, and it is not a full country list.",
    agencies: "List the inventory separately from the two geographic asides. Do not collapse the post into the United States only, or into EMEA only.",
    brands: "YouTube access to the commerce solution was described as later that summer, not as live on 5 May 2025.",
    amplify: "Use the one-click CTV auction if you already buy CTV in DV360, and do not brief the YouTube commerce access as live on announcement day.",
  }),
};
