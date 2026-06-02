import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, HTMLMotionProps } from 'framer-motion';

const FINAL_FALLBACK = '/images/destinations/general/about-min.jpeg';

interface OptimizedImageProps extends HTMLMotionProps<"img"> {
    containerClassName?: string;
    priority?: boolean;
    fallbackSrc?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
    src,
    alt,
    className,
    containerClassName = "",
    priority = false,
    fallbackSrc,
    onError: externalOnError,
    ...props
}) => {
    const [isLoaded, setIsLoaded] = useState(priority);
    const [currentSrc, setCurrentSrc] = useState<string | undefined>(src as string | undefined);
    const [errorCount, setErrorCount] = useState(0);
    const imgRef = React.useRef<HTMLImageElement>(null);

    // Keep src in sync and check if already loaded (for cached images)
    React.useEffect(() => {
        if (src !== currentSrc) {
            setCurrentSrc(src as string | undefined);
            const isActuallyLoaded = imgRef.current?.complete && imgRef.current?.naturalHeight !== 0;
            setIsLoaded(priority || isActuallyLoaded || false);
            setErrorCount(0);
        }
    }, [src, priority]);

    const handleError = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
        // Stage 1: Try cache-busting if it's not already dynamic
        if (errorCount === 0 && currentSrc && !currentSrc.includes('cb=')) {
            const separator = currentSrc.includes('?') ? '&' : '?';
            const newSrc = `${currentSrc}${separator}cb=${Date.now()}`;
            setCurrentSrc(newSrc);
            setErrorCount(1);
            return;
        }
        
        // Stage 2: try caller-provided fallback
        if (errorCount <= 1 && fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
            setErrorCount(2);
        } else if (errorCount < 3 && currentSrc !== FINAL_FALLBACK) {
            // Stage 3: try the global hero placeholder
            setCurrentSrc(FINAL_FALLBACK);
            setErrorCount(3);
        } else {
            // Stage 4: give up gracefully
            setIsLoaded(true);
        }
        // Forward to any external onError handler
        if (typeof externalOnError === 'function') {
            externalOnError(e as any);
        }
    }, [errorCount, fallbackSrc, currentSrc, externalOnError]);

    return (
        <div className={`relative overflow-hidden ${containerClassName}`}>
            {/* Shimmer/Placeholder */}
            <AnimatePresence>
                {!isLoaded && !priority && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-muted animate-pulse z-10"
                    />
                )}
            </AnimatePresence>

            <motion.img
                ref={imgRef}
                src={currentSrc}
                alt={alt}
                initial={priority ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
                animate={{
                    opacity: (isLoaded || priority) ? 1 : 0,
                    scale: (isLoaded || priority) ? 1 : 1.05
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onLoad={() => setIsLoaded(true)}
                onError={handleError as any}
                className={`${className} ${(priority || isLoaded) ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
                style={{ backgroundColor: (priority || isLoaded) ? 'transparent' : 'rgba(255,255,255,0.05)' }}
                loading={priority ? "eager" : "lazy"}
                decoding={priority ? "sync" : "async"}
                // @ts-ignore
                fetchpriority={priority ? "high" : "auto"}
                {...props}
            />
        </div>
    );
};

export default OptimizedImage;
