import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="max-w-5xl mx-auto w-full mt-16 px-4 mb-16">
            {/* Read More Toggle Container */}
            <div className={`relative overflow-hidden transition-all duration-1000 ease-in-out ${isExpanded ? 'max-h-[20000px] opacity-100' : 'max-h-24 opacity-80'}`}>
                
                <article className="prose prose-invert max-w-none lg:prose-xl text-gray-300 prose-headings:text-white prose-headings:font-bold prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-purple-200 prose-blockquote:border-l-purple-500 prose-blockquote:bg-gray-800/30 prose-blockquote:py-2 prose-blockquote:px-4 prose-li:marker:text-purple-500">
                    
                    <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
                        The Ultimate Guide to Time: Mastering Date Differences, Age Calculation, and Calendar Logic
                    </h1>

                    <div className="bg-gray-900/50 p-6 rounded-xl border border-white/10 my-8 not-prose">
                        <h3 className="text-xl font-bold text-white mb-4">Table of Contents</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-300">
                            <li><a href="#introduction" className="hover:text-purple-400 transition-colors">1. Introduction to Digital Time</a></li>
                            <li><a href="#why-calculate" className="hover:text-purple-400 transition-colors">2. Why We Calculate Time</a></li>
                            <li><a href="#how-it-works" className="hover:text-purple-400 transition-colors">3. How This Calculator Works</a></li>
                            <li><a href="#gregorian-complexities" className="hover:text-purple-400 transition-colors">4. The Gregorian Calendar Enigma</a></li>
                            <li><a href="#leap-years" className="hover:text-purple-400 transition-colors">5. The Mathematics of Leap Years</a></li>
                            <li><a href="#history-of-calendars" className="hover:text-purple-400 transition-colors">6. A Brief History of Calendars</a></li>
                            <li><a href="#epoch-time" className="hover:text-purple-400 transition-colors">7. Epoch Time & Programming</a></li>
                            <li><a href="#use-cases" className="hover:text-purple-400 transition-colors">8. Real World Use Cases</a></li>
                            <li><a href="#privacy" className="hover:text-purple-400 transition-colors">9. Privacy & Data Security</a></li>
                            <li><a href="#faq" className="hover:text-purple-400 transition-colors">10. Frequently Asked Questions</a></li>
                        </ul>
                    </div>

                    <section id="introduction">
                        <h2>1. Introduction to Digital Time</h2>
                        <p>Time is the invisible river that carries us all, yet measuring it with precision is one of the oldest and most complex challenges humanity has faced. In the digital age, the ability to instantly and accurately calculate the duration between two points in time—whether it's the age of a person, the tenure of a mortgage, or the countdown to a significant event—is more than just a convenience; it's a necessity.</p>
                        <p>Our <strong>Date Difference Calculator</strong> is designed to bridge the gap between complex calendrical mathematics and user-friendly design. By leveraging the processing power of modern web browsers, we can slice through the complexities of irregular month lengths, leap years, and time zones to deliver a result that is mathematically precise to the millisecond.</p>
                    </section>

                    <section id="why-calculate">
                        <h2>2. Why We Calculate Time</h2>
                        <p>Why do we need such precise tools? The human brain is excellent at estimating ("it's been about three years"), but terrible at calculation ("it's been exactly 1,042 days"). Precision matters in various fields:</p>
                        <ul>
                            <li><strong>Legal & Compliance:</strong> Contracts often specify durations in exact days. Missing a deadline by 24 hours can have significant legal ramifications.</li>
                            <li><strong>Financial Planning:</strong> Interest accrual, vesting periods, and loan amortizations depend on exact day counts.</li>
                            <li><strong>HR & Administration:</strong> Calculating service tenure for benefits, retirement, or leave entitlement requires precise "Year, Month, Day" logic.</li>
                            <li><strong>Personal Milestones:</strong> Knowing exactly how many days you've been alive, or how long you've been married, adds a layer of depth to personal celebrations.</li>
                        </ul>
                    </section>

                    <section id="how-it-works">
                        <h2>3. How This Calculator Works</h2>
                        <p>Under the hood, this application uses the <strong>JavaScript Date Object</strong>, a powerful tool built into every modern web browser. When you select a date, the browser converts that human-readable format (e.g., "October 27, 2023") into a timestamp.</p>
                        <p>This timestamp represents the number of milliseconds that have elapsed since the <strong>Unix Epoch</strong> (January 1, 1970, 00:00:00 UTC). By subtracting the start timestamp from the end timestamp, we get a raw difference in milliseconds. The magic happens in how we translate that raw number back into human terms.</p>
                        <blockquote>
                            "Code is poetry when it translates the abstract logic of the machine into the tangible reality of human experience."
                        </blockquote>
                        <p>We don't just divide by 365. That would be inaccurate. Instead, our algorithm virtually "walks" through the calendar year by year, month by month, and day by day, adjusting for the specific length of each month encountered. This ensures that a period covering February is treated differently than a period covering July.</p>
                    </section>

                    <section id="gregorian-complexities">
                        <h2>4. The Gregorian Calendar Enigma</h2>
                        <p>The calendar we use today, the <strong>Gregorian Calendar</strong>, was introduced by Pope Gregory XIII in 1582. It replaced the Julian calendar to correct a drift in the solar year. While accurate, it introduces irregularities that make mental math nearly impossible.</p>
                        <h3>Variable Month Lengths</h3>
                        <p>We all know the rhyme: "Thirty days hath September, April, June, and November..." But teaching a computer this rhyme involves complex conditional logic. A generic "month" does not exist in programming. There are four types of months:</p>
                        <ul>
                            <li><strong>28 Days:</strong> Common February.</li>
                            <li><strong>29 Days:</strong> Leap February.</li>
                            <li><strong>30 Days:</strong> April, June, September, November.</li>
                            <li><strong>31 Days:</strong> January, March, May, July, August, October, December.</li>
                        </ul>
                        <p>This variability is why you cannot simply say "1 month = 30 days." In our calculator, moving from January 31st to February 28th is calculated as "0 Months, 28 Days" or "1 Month" depending on the specific logic of inclusivity and context.</p>
                    </section>

                    <section id="leap-years">
                        <h2>5. The Mathematics of Leap Years</h2>
                        <p>The Earth takes approximately 365.24219 days to orbit the Sun. That extra 0.24219 days is a nuisance for calendar makers. If we ignored it, our calendar would drift by about 6 hours every year. After 100 years, the seasons would be off by 24 days!</p>
                        <p>To fix this, we add a Leap Day (February 29th) almost every four years. But it's not that simple. The rule is:</p>
                        <ol>
                            <li>If the year is divisible by 4, it is a leap year.</li>
                            <li><strong>UNLESS</strong> the year is divisible by 100, then it is NOT a leap year.</li>
                            <li><strong>UNLESS</strong> the year is also divisible by 400, then it IS a leap year.</li>
                        </ol>
                        <p>This means the year 2000 was a leap year, but 1900 was not. This calculator handles these edge cases seamlessly, ensuring that if your date range spans across the year 2000 or 2400, the extra day is accounted for.</p>
                    </section>

                    <section id="history-of-calendars">
                        <h2>6. A Brief History of Calendars</h2>
                        <p>Before the digital age, civilizations struggled with time. The <strong>Egyptians</strong> used a solar calendar. The <strong>Babylonians</strong> used a lunar one. The <strong>Mayans</strong> developed a complex system of interlocking cycles.</p>
                        <p>The transition to the Gregorian calendar was not instant. When Great Britain adopted it in 1752, they had to skip 11 days. People went to bed on September 2nd and woke up on September 14th! Historical date calculation tools often have to account for these "lost days," though our tool focuses on modern Gregorian dates for simplicity and relevance to current needs.</p>
                    </section>

                    <section id="epoch-time">
                        <h2>7. Epoch Time & Programming</h2>
                        <p>As mentioned, computers see time as a linear integer. This is efficient but abstract. The choice of <strong>January 1, 1970</strong> as the start of the epoch is arbitrary but standardized. It allows systems across the world, from Linux servers to iPhones, to agree on what time it is.</p>
                        <p>However, the "Year 2038 Problem" looms. Many older systems store time as a 32-bit integer, which will run out of space on January 19, 2038. Modern systems, including the JavaScript engine running this calculator, use 64-bit integers (or doubles), which effectively makes them safe for millions of years.</p>
                    </section>

                    <section id="use-cases">
                        <h2>8. Real World Use Cases</h2>
                        <p>Who uses this tool? Our analytics show a diverse range of applications:</p>
                        <ul>
                            <li><strong>Project Managers:</strong> Calculating the exact number of working weeks in a sprint.</li>
                            <li><strong>Expectant Parents:</strong> Tracking exact gestational age in weeks and days.</li>
                            <li><strong>Visa Applicants:</strong> Calculating days spent in a country to ensure compliance with the "90/180 rule" in the Schengen zone.</li>
                            <li><strong>Historians:</strong> determining the exact duration of historical wars or reigns of monarchs.</li>
                            <li><strong>Couples:</strong> Celebrating "1000 days together" anniversaries.</li>
                        </ul>
                    </section>

                    <section id="privacy">
                        <h2>9. Privacy & Data Security</h2>
                        <p>In an era of data breaches, we prioritize your security. This tool operates entirely <strong>Client-Side</strong>. This means:</p>
                        <ul>
                            <li><strong>No Server Logs:</strong> Your dates are processed by your own device's CPU.</li>
                            <li><strong>No Tracking:</strong> We do not store your date of birth or project deadlines.</li>
                            <li><strong>Offline Capability:</strong> Once the page loads, you can disconnect from the internet and the calculator will still work perfectly.</li>
                        </ul>
                    </section>

                    <section id="faq" className="mt-12 pt-8 border-t border-gray-700">
                        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            <div className="bg-gray-800/40 p-6 rounded-lg">
                                <h3 className="text-xl font-semibold text-white mb-2">Q: Does this calculator include the last day?</h3>
                                <p>A: By default, the calculation is <strong>exclusive</strong> of the end date (Start Day 00:00 to End Day 00:00). However, you can check the "Include End Date" box to add 1 day to the total, making it inclusive (Start Day to End Day inclusive).</p>
                            </div>
                            <div className="bg-gray-800/40 p-6 rounded-lg">
                                <h3 className="text-xl font-semibold text-white mb-2">Q: How accurate is the "Total Weeks" count?</h3>
                                <p>A: It is precise. We take the total number of days and divide by 7. The result includes decimal points (e.g., 5.4 weeks) to give you a granular understanding of the duration.</p>
                            </div>
                            <div className="bg-gray-800/40 p-6 rounded-lg">
                                <h3 className="text-xl font-semibold text-white mb-2">Q: Why do I see different results on other calculators?</h3>
                                <p>A: Discrepancies usually arise from how "months" are counted. Some tools assume a standard 30-day month, which is inaccurate. Our tool calculates the specific months involved in your date range (e.g., Feb vs March) for maximum accuracy.</p>
                            </div>
                            <div className="bg-gray-800/40 p-6 rounded-lg">
                                <h3 className="text-xl font-semibold text-white mb-2">Q: Is this tool free?</h3>
                                <p>A: Yes, this Date Difference Calculator is 100% free for personal and commercial use. There are no hidden fees or subscriptions.</p>
                            </div>
                        </div>
                    </section>

                </article>

                {/* Gradient Mask for Read More */}
                {!isExpanded && (
                    <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black via-black/90 to-transparent z-10 flex items-end justify-center pointer-events-none">
                    </div>
                )}
            </div>
            
            <div className="flex justify-center mt-4">
                <button 
                    onClick={() => setIsExpanded(!isExpanded)} 
                    className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-purple-600 font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-500/50"
                    aria-expanded={isExpanded}
                >
                    <span>{isExpanded ? 'Collapse Article' : 'Read Full Article'}</span>
                    <svg className={`w-5 h-5 ml-2 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default SeoArticle;