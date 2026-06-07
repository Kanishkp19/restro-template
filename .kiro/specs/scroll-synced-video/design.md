# Design Document: Scroll-Synced Video Feature

## Overview

This design specifies the implementation of a scroll-driven video playback system for the restaurant website hero section. The feature transforms the existing autoplay looping video into an interactive cinematic experience where video frames advance in synchronization with the user's scroll position.

### Design Goals

1. **Smooth Performance**: Maintain 60fps scrolling through optimized event handling and frame synchronization
2. **Seamless Integration**: Preserve existing hero layout, overlay, content, and styling while replacing the video playback mechanism
3. **Browser Compatibility**: Support all modern browsers with graceful fallback for unsupported environments
4. **Resource Efficiency**: Minimize memory usage and prevent leaks through proper cleanup patterns

### Key Technical Decisions

**Why not use a library (GSAP ScrollTrigger)?**
- Zero dependencies aligns with project's minimal dependency footprint (React + Vite only)
- Custom implementation provides precise control over video seeking behavior
- Avoids bundle size increase (~50KB for GSAP core + ScrollTrigger plugin)
- Native browser APIs (requestAnimationFrame, IntersectionObserver) provide sufficient performance

**Why requestAnimationFrame over throttled scroll events?**
- Synchronizes updates with browser repaint cycle, eliminating visual tearing
- Automatically adjusts to device refresh rate (60Hz/120Hz displays)
- Better battery life on mobile devices through coordinated frame scheduling

**Why custom hook pattern for scroll logic?**
- Separation of concerns: video rendering vs. scroll calculation logic
- Testable scroll synchronization logic in isolation
- Reusable pattern for future scroll-driven features

## Architecture

### Component Structure

```
ScrollVideoHero (replacement for Hero.jsx)
├── useScrollVideoSync (custom hook)
│   ├── Scroll position tracking
│   ├── Progress calculation (0-1 normalized)
│   ├── Frame timestamp computation
│   └── Cleanup management
├── Video element with ref
├── Existing hero overlay
├── Existing hero content (headline, CTA, scroll indicator)
└── Fallback image
```

### Data Flow

```mermaid
graph TD
    A[User Scrolls] --> B[Scroll Event Captured]
    B --> C[requestAnimationFrame scheduled]
    C --> D[Calculate scroll progress 0-1]
    D --> E[Compute video timestamp]
    E --> F[Update video.currentTime]
    F --> G[Browser seeks to frame]
    G --> H[Frame rendered to screen]
```

### State Management

The component maintains minimal state using React hooks:

1. **videoRef** (useRef): Reference to the video DOM element for direct currentTime manipulation
2. **videoError** (useState): Boolean flag for video load failure, triggers fallback image
3. **entered** (useState): Boolean for staggered entrance animations of hero content
4. **scrolled** (useState): Boolean to hide scroll indicator after 80% viewport scroll
5. **videoDuration** (useState): Stored video duration in seconds once metadata loads

No global state management required - all state is component-local.

## Components and Interfaces

### ScrollVideoHero Component

**File**: `src/components/ScrollVideoHero.jsx`

**Purpose**: Replaces existing Hero.jsx with scroll-synced video functionality

**Props**: None (uses data from restaurantData.js like current Hero)

**Component Structure**:
```jsx
export default function ScrollVideoHero() {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const [entered, setEntered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Custom hook for scroll synchronization
  useScrollVideoSync(videoRef, videoDuration, SCROLL_RANGE_MULTIPLIER);

  // Existing entrance animation logic
  // Existing scroll indicator visibility logic
  // Video metadata loaded handler
  // Error handler for video load failure

  return (
    // Same JSX structure as Hero.jsx
    // Video element with modified attributes (no autoplay, loop)
    // Same overlay, content, and scroll indicator
  );
}
```

**Key Differences from Hero.jsx**:
- Remove `autoplay` and `loop` attributes from video element
- Add `preload="auto"` for faster seeking performance
- Add `onLoadedMetadata` handler to capture video duration
- Replace video ref usage to support currentTime seeking
- Integrate `useScrollVideoSync` hook

### useScrollVideoSync Custom Hook

**File**: `src/hooks/useScrollVideoSync.js`

**Purpose**: Encapsulates scroll-to-video synchronization logic with performance optimizations

**Interface**:
```javascript
/**
 * Synchronizes video playback with scroll position
 * @param {React.RefObject} videoRef - Reference to video element
 * @param {number} videoDuration - Total video duration in seconds
 * @param {number} scrollRangeMultiplier - Viewport heights for scroll range (default: 2)
 */
function useScrollVideoSync(videoRef, videoDuration, scrollRangeMultiplier = 2)
```

**Implementation Pattern**:
```javascript
export function useScrollVideoSync(videoRef, videoDuration, scrollRangeMultiplier = 2) {
  const rafIdRef = useRef(null);
  const lastScrollTimeRef = useRef(0);

  useEffect(() => {
    if (!videoRef.current || !videoDuration) return;

    const video = videoRef.current;
    const scrollRange = window.innerHeight * scrollRangeMultiplier;

    const handleScroll = () => {
      // Cancel previous frame request if still pending
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      // Schedule update for next animation frame
      rafIdRef.current = requestAnimationFrame(() => {
        const scrollPosition = window.scrollY;
        const progress = Math.min(Math.max(scrollPosition / scrollRange, 0), 1);
        const targetTime = progress * videoDuration;

        // Only update if change is significant (> 0.016s = ~1 frame at 60fps)
        if (Math.abs(video.currentTime - targetTime) > 0.016) {
          video.currentTime = targetTime;
        }
      });
    };

    // Initial frame set
    handleScroll();

    // Passive event listener for scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [videoRef, videoDuration, scrollRangeMultiplier]);
}
```

**Performance Optimizations**:
1. **requestAnimationFrame batching**: Coalesces multiple scroll events within single frame
2. **Passive event listener**: Browser can optimize scroll handling, improves mobile performance
3. **Delta threshold**: Only seeks if time difference exceeds one frame (~16ms), prevents redundant seeks
4. **RAF cancellation**: Prevents frame callback accumulation if scroll events fire faster than 60fps

## Data Models

### Scroll Synchronization Model

```typescript
interface ScrollSyncState {
  scrollPosition: number;      // Current window.scrollY in pixels
  scrollRange: number;          // Total scroll distance (viewportHeight × multiplier)
  progress: number;             // Normalized 0-1 value (scrollPosition / scrollRange)
  videoDuration: number;        // Total video length in seconds
  targetTimestamp: number;      // Calculated video time (progress × videoDuration)
}
```

### Video Metadata Model

```typescript
interface VideoMetadata {
  duration: number;             // Video duration from video.duration
  readyState: number;           // 0-4 indicating video load state
  seekable: TimeRanges;         // Seekable time ranges
  currentTime: number;          // Current playback position in seconds
}
```

### Configuration Model

```typescript
interface ScrollVideoConfig {
  scrollRangeMultiplier: number;  // Default: 2 (two viewport heights)
  seekThreshold: number;           // Default: 0.016 (one frame at 60fps)
  videoPath: string;               // Default: "hero.mp4"
  fallbackImageUrl: string;        // Unsplash fallback
}
```

**Constants** (defined in component):
```javascript
const SCROLL_RANGE_MULTIPLIER = 2; // Two viewport heights
const SEEK_THRESHOLD = 0.016;       // ~1 frame at 60fps
const VIDEO_PATH = "hero.mp4";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1920&q=80";
```

## Error Handling

### Video Load Failures

**Scenario**: Video file fails to load (network error, missing file, unsupported codec)

**Detection**: `<video>` element `onError` event

**Handling**:
```javascript
const handleVideoError = () => {
  console.warn('Video failed to load, using fallback image');
  setVideoError(true);
};

// In JSX
<video
  ref={videoRef}
  onError={handleVideoError}
  // ...
/>
```

**User Experience**: Fallback image displays immediately, no visible error to user

### Seeking Failures

**Scenario**: Browser cannot seek to specific timestamp (codec issues, corrupted video)

**Detection**: Video `currentTime` doesn't update after assignment

**Handling**:
```javascript
// In useScrollVideoSync hook
const targetTime = progress * videoDuration;

try {
  video.currentTime = targetTime;
} catch (error) {
  console.warn('Video seeking failed:', error);
  // Fail silently - video stays at last successful frame
}
```

**User Experience**: Video remains at last successfully seeked frame, no crash

### Missing Video Duration

**Scenario**: Video metadata doesn't load (`duration` is NaN or 0)

**Detection**: Check `videoDuration` state before enabling sync

**Handling**:
```javascript
// In useScrollVideoSync hook
useEffect(() => {
  if (!videoRef.current || !videoDuration) return;
  // Only attach scroll listener if duration is valid
}, [videoRef, videoDuration, scrollRangeMultiplier]);
```

**User Experience**: Video shows first frame as static image until metadata loads

### Browser Incompatibility

**Scenario**: Browser doesn't support MP4/H.264 (very rare in modern browsers)

**Detection**: `canPlayType()` check or video error event

**Handling**:
```javascript
// Optional: Add canPlayType check
const video = videoRef.current;
const canPlay = video.canPlayType('video/mp4; codecs="avc1.42E01E"');

if (canPlay === '') {
  // Browser doesn't support format
  setVideoError(true);
}
```

**User Experience**: Fallback image displays

### Memory Leak Prevention

**Scenario**: Component unmounts while scroll listener and RAF callbacks are active

**Detection**: React useEffect cleanup function

**Handling**:
```javascript
// In useScrollVideoSync hook cleanup
return () => {
  window.removeEventListener('scroll', handleScroll);
  if (rafIdRef.current) {
    cancelAnimationFrame(rafIdRef.current);
  }
};
```

**Validation**: No memory leaks - cleanup runs on unmount

## Testing Strategy

### Unit Tests

**Test Framework**: Vitest (aligns with Vite, no Jest configuration needed)

**Test File**: `src/hooks/useScrollVideoSync.test.js`

**Example-Based Tests**:
1. **Hook initializes without errors** - renders without crashing with valid inputs
2. **Hook skips sync when video ref is null** - no scroll listener attached
3. **Hook skips sync when duration is 0** - no scroll listener attached
4. **Cleanup removes event listeners** - unmounting doesn't leave listeners attached
5. **RAF callback is cancelled on cleanup** - no pending callbacks after unmount

**Test File**: `src/components/ScrollVideoHero.test.jsx`

**Example-Based Tests**:
1. **Component renders with video element** - video tag present in DOM
2. **Component shows fallback on video error** - fallback image visible when onError fires
3. **Component sets video to muted** - muted attribute present
4. **Component disables autoplay and loop** - attributes not present
5. **Scroll indicator hides after 80% scroll** - indicator has hidden class after scroll threshold

### Integration Tests

**Test Approach**: Playwright or Cypress for end-to-end browser testing

**Critical Integration Tests**:
1. **Video loads and metadata is captured** - videoDuration state updates after load
2. **Scrolling updates video currentTime** - verify currentTime changes within 50ms of scroll
3. **Scroll range spans configured viewport heights** - video reaches end at 2vh scroll
4. **Reverse scrolling rewinds video** - currentTime decreases when scrolling up
5. **Fallback image displays on video failure** - simulate network failure, verify fallback

**Performance Test**:
- **Scroll performance remains 60fps** - use Chrome DevTools Performance panel, ensure no frame drops during scroll

### Property-Based Testing Applicability Assessment

**Is PBT appropriate for this feature?**

**Analysis**:
- Core logic is scroll position calculation: `progress = clamp(scrollY / scrollRange, 0, 1)`
- Video synchronization is a **pure mathematical transformation** (scroll → time)
- Universal properties exist that should hold for all scroll positions

**Decision**: ✅ **Property-based testing IS appropriate**

The scroll-to-video synchronization logic is a pure function with clear mathematical properties that should hold across all input ranges. This makes it an excellent candidate for property-based testing.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Progress Clamping

*For any* scroll position value (including negative, zero, positive, and extreme values), the calculated progress SHALL always be clamped between 0 and 1 (inclusive).

**Validates: Requirements 2.4**

**Test Strategy**: Generate random scroll positions from -10,000 to +100,000 pixels, verify progress is always in [0, 1]

### Property 2: Timestamp Proportionality

*For any* valid progress value in [0, 1] and any positive video duration, the calculated timestamp SHALL equal `progress × duration` and SHALL be within the valid video time range [0, duration].

**Validates: Requirements 2.2**

**Test Strategy**: Generate random progress values [0, 1] and durations [1, 600] seconds, verify timestamp calculation accuracy

### Property 3: Monotonic Scroll-Time Relationship

*For any* two scroll positions within the valid range, if `scrollPosition2 > scrollPosition1`, then `timestamp2 >= timestamp1`, and if `scrollPosition2 < scrollPosition1`, then `timestamp2 <= timestamp1`. The relationship between timestamps SHALL always match the relationship between scroll positions.

**Validates: Requirements 2.1, 6.1, 6.2**

**Test Strategy**: Generate pairs of scroll positions in both increasing and decreasing order, verify timestamp ordering matches scroll position ordering

### Property 4: Scroll History Independence

*For any* sequence of scroll positions ending at position P, the resulting video timestamp SHALL depend only on P and SHALL be identical regardless of the scroll path taken to reach P.

**Validates: Requirements 6.3**

**Test Strategy**: Generate random scroll sequences (e.g., [0→100→50] vs [0→50]) ending at same position, verify final timestamps are identical

### Property 5: Seek Threshold Optimization

*For any* video element state, if the difference between current timestamp and target timestamp is less than the seek threshold (0.016s), the video currentTime SHALL NOT be updated.

**Validates: Requirements 4.2, 4.3**

**Test Strategy**: Generate random current and target timestamps with differences below threshold, verify no seek operation occurs

### Property 6: Scroll Range Boundary Behavior

*For any* scroll position at or beyond the scroll range, the video SHALL be at the final frame (timestamp = duration), and *for any* scroll position at or below 0, the video SHALL be at the first frame (timestamp = 0).

**Validates: Requirements 3.4, 2.4**

**Test Strategy**: Generate scroll positions beyond range boundaries, verify timestamp clamps to duration or 0

### Property 7: Configuration Multiplier Effect

*For any* scroll range multiplier M and viewport height H, the scroll range SHALL equal M × H pixels, and when scrolled exactly M × H pixels, the video progress SHALL be 1.0.

**Validates: Requirements 3.1, 3.2**

**Test Strategy**: Generate random multipliers [1, 5] and viewport heights [400, 2000], verify scrollRange = M × H and progress reaches 1.0 at exactly M × H pixels

### Testing Configuration for Property-Based Tests

**Library**: fast-check (for JavaScript property-based testing)

**Installation**: `npm install --save-dev fast-check`

**Minimum Iterations**: 100 runs per property test

**Test Tag Format**:
```javascript
// Feature: scroll-synced-video, Property 1: Progress Clamping
test('progress is always clamped between 0 and 1', () => {
  fc.assert(
    fc.property(fc.integer(-10000, 100000), (scrollPosition) => {
      // Test implementation
    }),
    { numRuns: 100 }
  );
});
```

### Testing Strategy Summary

**Dual Testing Approach**:
- **Unit tests**: Cover specific examples (video error, cleanup, initialization)
- **Property tests**: Verify scroll calculation logic holds across all inputs
- **Integration tests**: Validate browser behavior and performance with real video element

**Test Coverage Goals**:
- 100% coverage of useScrollVideoSync hook logic
- All error handling paths tested (video error, missing duration, seek failure)
- All cleanup paths verified (no memory leaks)
- Performance validated (60fps maintained during scroll)

**Property Testing Focus Areas**:
- Scroll position → progress calculation (Properties 1, 3, 6, 7)
- Progress → timestamp calculation (Property 2)
- Bidirectional scroll behavior (Properties 3, 4)
- Performance optimizations (Property 5)

**Why Property Testing Adds Value**:
- Scroll positions have infinite input space - property tests explore edge cases (negative values, extreme values, boundary conditions)
- Mathematical invariants (clamping, monotonicity, proportionality) should hold universally
- Human-written examples might miss edge cases like scroll overflow, negative scroll, or floating-point precision issues
- 100 iterations will discover bugs that 3-5 example tests would miss

