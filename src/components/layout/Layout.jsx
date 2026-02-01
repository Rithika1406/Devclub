import React, { useRef, useEffect, useState } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import '../../styles/global.css';
import Navbar from '../ui/Navbar';
import ScrollContext from '../../context/ScrollContext';

const Layout = ({ children }) => {
    const scrollRef = useRef(null);
    const [scroll, setScroll] = useState(null);

    useEffect(() => {
        // Locomotive Scroll v5 initialization
        const locomotiveScroll = new LocomotiveScroll();

        setScroll(locomotiveScroll);

        return () => {
            if (locomotiveScroll) locomotiveScroll.destroy();
        };
    }, []);

    return (
        <ScrollContext.Provider value={{ scroll }}>
            <Navbar />
            <div data-scroll-container ref={scrollRef}>
                <main style={{ width: '100%' }}>
                    {children}
                </main>
            </div>
        </ScrollContext.Provider>
    );
};

export default Layout;
