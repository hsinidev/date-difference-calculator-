import React, { useState, PropsWithChildren } from 'react';

type ModalType = 'About' | 'Contact' | 'Guide' | 'Privacy' | 'Terms' | 'DMCA';

const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-gray-900 border border-white/20 text-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto transform transition-all scale-100" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm p-6 flex justify-between items-center border-b border-white/10 z-10">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
                </div>
                <div className="p-8 text-gray-300 space-y-6 leading-relaxed">
                    {children}
                </div>
                <div className="p-6 border-t border-white/10 bg-gray-900/50 text-right">
                    <button onClick={onClose} className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">Close</button>
                </div>
            </div>
        </div>
    );
};

const ThemeLayout: React.FC<PropsWithChildren<{}>> = ({ children }) => {
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);

    const getModalContent = (modal: ModalType) => {
        switch (modal) {
            case 'About': return (
                <>
                    <p>Welcome to the <strong>Date Difference & Age Calculator</strong>, a premier digital utility crafted for precision and ease of use. In a world where time management is critical, accurate date arithmetic is a necessity for professionals, students, and planners alike.</p>
                    <p>This application utilizes advanced, client-side algorithms to perform instant calculations without the latency or privacy risks associated with server-side processing. Whether you are determining the exact tenure of an employee, planning a construction timeline, or simply calculating your exact age down to the day, this tool delivers results with mathematical certainty.</p>
                    <p>Built with <strong>React 18</strong> and <strong>TypeScript</strong>, the interface is designed to be responsive, accessible, and aesthetically pleasing, ensuring a seamless experience across all devices from desktop monitors to mobile phones.</p>
                </>
            );
            case 'Contact': return (
                <>
                    <p>We value your feedback and are here to assist with any inquiries regarding the Date Difference Calculator. Whether you have suggestions for new features, have encountered a bug, or simply want to say hello, we want to hear from you.</p>
                    <div className="bg-gray-800/50 p-6 rounded-lg border border-white/5 mt-4">
                        <h4 className="text-lg font-semibold text-white mb-4">Contact Information</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <span className="font-medium text-purple-400 w-24">Website:</span>
                                <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-purple-300 underline">doodax.com</a>
                            </li>
                            <li className="flex items-start">
                                <span className="font-medium text-purple-400 w-24">Email:</span>
                                <a href="mailto:hsini.web@gmail.com" className="text-white hover:text-purple-300 underline">hsini.web@gmail.com</a>
                            </li>
                            <li className="flex items-start">
                                <span className="font-medium text-purple-400 w-24">Developer:</span>
                                <span>HSINI MOHAMED</span>
                            </li>
                        </ul>
                    </div>
                    <p className="mt-4 text-sm text-gray-400">We aim to respond to all inquiries within 24-48 business hours.</p>
                </>
            );
            case 'Guide': return (
                <>
                    <h3 className="font-semibold text-xl text-white mb-4">Comprehensive User Guide</h3>
                    <p>Using the Date Difference Calculator is intuitive, but we've included advanced options to ensure you get the exact data you need.</p>
                    
                    <div className="space-y-6 mt-6">
                        <div>
                            <h4 className="text-lg font-medium text-purple-300 mb-2">1. Entering Dates</h4>
                            <p>Use the calendar pickers to select your <strong>Start Date</strong> and <strong>End Date</strong>. You can click on the calendar icon to browse by month and year, or type the date manually if your browser supports it.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium text-purple-300 mb-2">2. Understanding "Include End Date"</h4>
                            <p>By default, date subtraction is <em>exclusive</em>. For example, from Jan 1st to Jan 2nd is mathematically 1 day. However, in many real-world contexts (like leave applications or itineraries), you want to count both days. Checking the <strong>"Include End Date"</strong> box adds exactly one day to the final count.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium text-purple-300 mb-2">3. Interpreting Results</h4>
                            <ul className="list-disc list-inside space-y-1 ml-2">
                                <li><strong>Full Breakdown:</strong> Shows Years, Months, and Days combined (e.g., "1 Year, 2 Months, 5 Days").</li>
                                <li><strong>Total Days:</strong> The absolute number of days between the two points.</li>
                                <li><strong>Total Weeks:</strong> Useful for project sprints or pregnancy tracking.</li>
                                <li><strong>Total Hours:</strong> The number of hours (Days * 24).</li>
                            </ul>
                        </div>
                    </div>
                </>
            );
            case 'Privacy': return (
                <>
                    <p>At <strong>doodax.com</strong>, we take your privacy seriously. This Privacy Policy document contains types of information that is collected and recorded by Date Difference Calculator and how we use it.</p>
                    
                    <h4 className="text-lg font-semibold text-white mt-4 mb-2">Data Processing</h4>
                    <p>Our application is designed with a <strong>privacy-first architecture</strong>. All calculations performed on this page are executed strictly within your web browser using JavaScript. <strong>We do not collect, store, or transmit the dates you enter to any external server.</strong> Your data never leaves your device.</p>

                    <h4 className="text-lg font-semibold text-white mt-4 mb-2">Log Files</h4>
                    <p>Like many other Web sites, we may use standard log files. These files merely log visitors to the site - usually a standard procedure for hosting companies and a part of hosting services's analytics. The information inside the log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and possibly the number of clicks. This information is used to analyze trends, administer the site, track user's movement around the site, and gather demographic information.</p>

                    <h4 className="text-lg font-semibold text-white mt-4 mb-2">Cookies</h4>
                    <p>We do not use persistent cookies to track your personal behavior. We may use local storage to temporarily remember your preferences (like theme settings) to enhance your user experience.</p>
                </>
            );
            case 'Terms': return (
                <>
                    <p>Welcome to Date Difference Calculator. By accessing this website we assume you accept these terms and conditions. Do not continue to use Date Difference Calculator if you do not agree to take all of the terms and conditions stated on this page.</p>

                    <h4 className="text-lg font-semibold text-white mt-4 mb-2">License</h4>
                    <p>Unless otherwise stated, HSINI MOHAMED Development and/or its licensors own the intellectual property rights for all material on Date Difference Calculator. All intellectual property rights are reserved. You may access this from Date Difference Calculator for your own personal use subjected to restrictions set in these terms and conditions.</p>

                    <h4 className="text-lg font-semibold text-white mt-4 mb-2">Disclaimer</h4>
                    <p>The materials on Date Difference Calculator's website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
                    <p>While we strive for mathematical accuracy, we are not liable for any errors, delays, or inaccuracies in the calculations provided. Users should verify critical dates independently.</p>
                </>
            );
            case 'DMCA': return (
                <>
                    <p>We respect the intellectual property rights of others. It is our policy to respond to any claim that Content posted on the Service infringes the copyright or other intellectual property infringement of any person.</p>
                    <p>If you are a copyright owner, or authorized on behalf of one, and you believe that the copyrighted work has been copied in a way that constitutes copyright infringement that is taking place through the Service, you must submit your notice in writing to the attention of "Copyright Infringement" via email to <strong>hsini.web@gmail.com</strong>.</p>
                    <p>You must include in your notice a detailed description of the alleged infringement. You may be held accountable for damages (including costs and attorneys' fees) for misrepresenting that any Content is infringing your copyright.</p>
                </>
            );
        }
    };
    
    const navLinks: ModalType[] = ['About', 'Contact', 'Guide', 'Privacy', 'Terms', 'DMCA'];

    return (
        <div className="min-h-screen w-full bg-black text-white cosmic-background flex flex-col font-sans selection:bg-purple-500 selection:text-white">
            <header className="py-5 px-6 md:px-8 border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-40 transition-all duration-300">
                <nav className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-lg">D</div>
                        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">DateCalc</span>
                    </div>
                    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        {navLinks.map(link => (
                            <li key={link}>
                                <button 
                                    onClick={() => setActiveModal(link)} 
                                    className="text-sm font-medium text-gray-400 hover:text-white hover:text-shadow-glow transition-all duration-200"
                                >
                                    {link === 'Privacy' ? 'Privacy' : link === 'Terms' ? 'Terms' : link}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>
            
            <main className="flex flex-col flex-grow relative z-10">{children}</main>

            <footer className="py-8 px-4 bg-black/60 border-t border-white/10 text-center backdrop-blur-lg mt-auto">
                <div className="container mx-auto flex flex-col items-center gap-4">
                    <div className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} Date Difference Calculator. All rights reserved.
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-sm">
                        <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">doodax.com</a>
                        <span className="hidden md:inline text-gray-600">•</span>
                        <a href="mailto:hsini.web@gmail.com" className="text-gray-400 hover:text-white transition-colors">hsini.web@gmail.com</a>
                    </div>
                    <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10">
                         <p className="text-sm text-gray-300">
                            Powered by <span className="font-bold text-white">HSINI MOHAMED</span>
                        </p>
                        <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="text-xs text-purple-400 hover:text-purple-300 hover:underline block mt-1">
                            https://github.com/hsinidev
                        </a>
                    </div>
                </div>
            </footer>

            {activeModal && (
                <Modal title={activeModal} onClose={() => setActiveModal(null)}>
                    {getModalContent(activeModal)}
                </Modal>
            )}
        </div>
    );
};

export default ThemeLayout;