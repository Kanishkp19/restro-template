# Implementation Plan: Scroll-Synced Video Feature

## Overview

This plan implements a scroll-driven video playback system that replaces the existing autoplay looping video with an interactive cinematic experience. The video frames advance in synchronization with scroll position, creating a smooth animation effect as users navigate down the page.

## Tasks

- [x] 1. Set up testing infrastructure and install dependencies
  - Install Vitest testing framework: `npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom`
  - Install fast-check for property-based testing: `npm install --save-dev fast-check`
  - Configure Vitest in `vite.config.js` with jsdom environment
  - Create test setup file for React Testing Library
  - _Requirements: 4.1, 4.2, 4.3, 8.1, 8.2_

- [ ] 2. Implement useScrollVideoSync custom hook
  - [ ] 2.1 Create core scroll synchronization hook
    - Create `src/hooks/useScrollVideoSync.js` with hook skeleton
    - Implement scroll position tracking with passive event listener
    - Add requestAnimationFrame batching for scroll events
    - Calculate normalized progress (0-1) from scroll position and range
    - Compute video timestamp from progress and duration
    - Update video element currentTime with seek threshold optimization (0.016s)
    - Add cleanup function to remove listeners and cancel RAF callbacks
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 4.1, 4.2, 8.1, 8.2, 8.3_

  - [ ]* 2.2 Write property test for progress clamping
    - **Property 1: Progress Clamping**
    - **Validates: Requirements 2.4**
    - Generate random scroll positions from -10,000 to +100,000 pixels
    - Verify calculated progress is always clamped between 0 and 1 (inclusive)
    - Use fast-check with 100 iterations

  - [ ]* 2.3 Write property test for timestamp proportionality
    - **Property 2: Timestamp Proportionality**
    - **Validates: Requirements 2.2**
    - Generate random progress values [0, 1] and video durations [1, 600] seconds
    - Verify timestamp equals progress × duration
    - Verify timestamp is within valid range [0, duration]
    - Use fast-check with 100 iterations

  - [ ]* 2.4 Write property test for monotonic scroll-time relationship
    - **Property 3: Monotonic Scroll-Time Relationship**
    - **Validates: Requirements 2.1, 6.1, 6.2**
    - Generate pairs of scroll positions in increasing and decreasing order
    - Verify timestamp ordering matches scroll position ordering
    - Verify forward scroll produces non-decreasing timestamps
    - Verify backward scroll produces non-increasing timestamps
    - Use fast-check with 100 iterations

  - [ ]* 2.5 Write property test for scroll history independence
    - **Property 4: Scroll History Independence**
    - **Validates: Requirements 6.3**
    - Generate random scroll sequences ending at the same position
    - Verify final timestamps are identical regardless of scroll path
    - Test sequences like [0→100→50] vs [0→50]
    - Use fast-check with 100 iterations

  - [ ]* 2.6 Write property test for seek threshold optimization
    - **Property 5: Seek Threshold Optimization**
    - **Validates: Requirements 4.2, 4.3**
    - Generate random current and target timestamps with differences below 0.016s threshold
    - Verify no seek operation occurs when difference is below threshold
    - Verify seek operation occurs when difference exceeds threshold
    - Use fast-check with 100 iterations

  - [ ]* 2.7 Write property test for scroll range boundary behavior
    - **Property 6: Scroll Range Boundary Behavior**
    - **Validates: Requirements 3.4, 2.4**
    - Generate scroll positions at and beyond scroll range boundaries
    - Verify video timestamp clamps to duration at upper boundary
    - Verify video timestamp clamps to 0 at lower boundary
    - Use fast-check with 100 iterations

  - [ ]* 2.8 Write property test for configuration multiplier effect
    - **Property 7: Configuration Multiplier Effect**
    - **Validates: Requirements 3.1, 3.2**
    - Generate random multipliers [1, 5] and viewport heights [400, 2000]
    - Verify scroll range equals multiplier × viewport height
    - Verify progress reaches 1.0 at exactly multiplier × viewport height pixels
    - Use fast-check with 100 iterations

  - [ ]* 2.9 Write unit tests for hook behavior
    - Test hook initializes without errors with valid inputs
    - Test hook skips sync when video ref is null
    - Test hook skips sync when duration is 0
    - Test cleanup removes scroll event listeners
    - Test RAF callback is cancelled on cleanup
    - Test passive event listener flag is set correctly
    - _Requirements: 8.1, 8.2, 8.3_

- [ ] 3. Checkpoint - Verify hook implementation and tests
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 4. Create ScrollVideoHero component
  - [ ] 4.1 Implement base component structure
    - Create `src/components/ScrollVideoHero.jsx` file
    - Copy existing Hero component structure as starting point
    - Add videoRef, videoError, videoDuration state management
    - Preserve existing entered and scrolled state logic
    - Maintain existing hero content (headline, CTA, scroll indicator)
    - Preserve existing overlay and fallback image mechanism
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [ ] 4.2 Integrate video synchronization
    - Import useScrollVideoSync hook into component
    - Remove autoplay and loop attributes from video element
    - Add preload="auto" attribute for faster seeking
    - Add onLoadedMetadata handler to capture video duration
    - Wire videoRef and videoDuration to useScrollVideoSync hook
    - Pass SCROLL_RANGE_MULTIPLIER constant (value: 2) to hook
    - _Requirements: 1.1, 1.2, 1.4, 2.1, 2.2, 3.1, 3.2_

  - [ ] 4.3 Implement error handling and fallback logic
    - Add onError handler for video load failures
    - Set videoError state to true on video error
    - Display fallback image when videoError is true
    - Add optional canPlayType check for browser compatibility
    - Log warnings for video failures without exposing errors to users
    - _Requirements: 1.3, 5.2_

  - [ ]* 4.4 Write unit tests for ScrollVideoHero component
    - Test component renders with video element
    - Test fallback image displays on video error
    - Test video element has muted attribute
    - Test autoplay and loop attributes are not present
    - Test preload="auto" attribute is present
    - Test scroll indicator hides after 80% viewport scroll
    - Test entrance animations trigger correctly
    - _Requirements: 1.4, 1.5, 7.4_

- [ ] 5. Create component stylesheet
  - [ ] 5.1 Create ScrollVideoHero.css
    - Copy existing Hero.css as base
    - Ensure video positioning matches existing Hero layout
    - Verify overlay gradient styling is preserved
    - Verify content positioning matches existing design
    - Verify scroll indicator animation styles are maintained
    - _Requirements: 7.1, 7.2, 7.4_

- [ ] 6. Checkpoint - Verify component implementation
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Integration and wiring
  - [ ] 7.1 Update App.jsx to use ScrollVideoHero
    - Replace Hero component import with ScrollVideoHero
    - Update component usage in JSX
    - Verify no other changes needed in App.jsx
    - _Requirements: 7.1, 7.2, 7.3_

  - [ ] 7.2 Configure video format and optimization
    - Verify hero.mp4 uses H.264 codec
    - Check video has regular keyframes for accurate seeking
    - Add playsInline attribute to video element for iOS compatibility
    - Document video format requirements in code comments
    - _Requirements: 5.1, 5.3, 5.4_

  - [ ]* 7.3 Write integration tests for browser behavior
    - Test video loads and metadata is captured
    - Test scrolling updates video currentTime within 50ms
    - Test scroll range spans configured viewport heights (2vh)
    - Test reverse scrolling rewinds video
    - Test fallback image displays on video failure
    - Use Vitest with jsdom for DOM manipulation testing
    - _Requirements: 1.1, 2.5, 3.2, 6.1, 6.2, 1.3_

  - [ ]* 7.4 Write performance validation tests
    - Test scroll event handling uses requestAnimationFrame
    - Test multiple scroll events within single frame are batched
    - Test seek threshold prevents redundant seeks
    - Test memory cleanup on component unmount
    - Document expected 60fps performance in test comments
    - _Requirements: 4.1, 4.2, 4.3, 8.1, 8.2_

- [ ] 8. Final verification and cleanup
  - [ ] 8.1 Manual testing checklist
    - Test scroll-to-video synchronization in Chrome, Firefox, Safari
    - Verify smooth 60fps scrolling performance
    - Test forward and backward scrolling behavior
    - Verify fallback image displays when video is unavailable
    - Test on mobile devices (iOS Safari, Chrome Android)
    - Verify scroll indicator hides at 80% viewport scroll
    - _Requirements: 2.5, 4.3, 5.2, 6.1, 6.2, 7.4_

  - [ ] 8.2 Update documentation
    - Add code comments explaining scroll synchronization logic
    - Document SCROLL_RANGE_MULTIPLIER configuration constant
    - Document SEEK_THRESHOLD optimization value
    - Add JSDoc comments to useScrollVideoSync hook
    - Document video format requirements (MP4/H.264, keyframes)
    - _Requirements: 3.3, 4.2, 5.1, 5.4_

  - [ ] 8.3 Verify no regressions
    - Confirm all existing hero functionality remains intact
    - Test hero content visibility and positioning
    - Verify CTA button scrolls to reservations section
    - Verify scroll indicator scrolls to about section
    - Test entrance animations for all hero elements
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [ ] 9. Final checkpoint - Complete feature verification
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Property-based tests validate universal correctness properties across all input ranges
- Unit tests validate specific examples and edge cases
- Integration tests verify browser behavior and performance
- Testing framework: Vitest with jsdom for React component testing
- Property testing library: fast-check with 100 iterations per property
- Minimum browser support: Chrome 90+, Firefox 88+, Safari 14+, iOS Safari 14+
- Video format: MP4 with H.264 codec, regular keyframes every 30 frames
- Scroll range: 2 viewport heights (configurable via SCROLL_RANGE_MULTIPLIER)
- Seek threshold: 0.016s (~1 frame at 60fps) to prevent redundant seeks
- Performance target: 60fps scrolling with no frame drops

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "4.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "4.2"] },
    { "id": 3, "tasks": ["4.3", "5.1"] },
    { "id": 4, "tasks": ["4.4", "7.1", "7.2"] },
    { "id": 5, "tasks": ["7.3", "7.4", "8.1", "8.2"] },
    { "id": 6, "tasks": ["8.3"] }
  ]
}
```
