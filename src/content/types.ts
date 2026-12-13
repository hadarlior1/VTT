export interface Highlight { x: number; y: number; w: number; h: number } // percentages 0-100
// A later screen of the same step, shown from word `at` of the script on (an image, or a short screen recording).
export interface Frame { at: number; src: string; video?: boolean; highlight?: Highlight }
export interface Step { id: string; title: string; script: string; highlight?: Highlight; tip?: string; warning?: string; frames?: Frame[] }
// `intro`: short spoken opening for the module's HeyGen video (`/avatar/m<id>.mp4`).
export interface Module { id: string; title: string; icon: string; intro?: string; steps: Step[] }
