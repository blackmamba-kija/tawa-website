import { describe, it, expect } from 'vitest';
import {
    classifyUserIntent,
    extractEntitiesFromQuery,
    searchWebsiteContent,
    evaluateIntentRelevance
} from '../utils/siteKnowledgeRetriever';

import greetingsData from './eval/greetings.json';
import reservesData from './eval/reserves.json';
import tourismData from './eval/tourism.json';
import permitsData from './eval/permits.json';
import tariffsData from './eval/tariffs.json';
import investmentsData from './eval/investments.json';
import comparisonsData from './eval/comparisons.json';
import spellingData from './eval/spelling.json';
import contextData from './eval/context.json';
import unsupportedData from './eval/unsupported.json';
import organizationsData from './eval/organizations.json';
import tawaIdentityData from './eval/tawa_identity.json';
import { processInputPipeline } from '../utils/siteKnowledgeRetriever';

describe('TAWA Chatbot Automated Evaluation Suite', () => {

    describe('1. Greetings Suite', () => {
        greetingsData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent}`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('2. Reserves Suite', () => {
        reservesData.forEach((tc) => {
            it(`should process reserve query "${tc.input}"`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
                if (tc.expectedEntities.length > 0) {
                    const entities = extractEntitiesFromQuery(tc.input);
                    expect(entities).toContain(tc.expectedEntities[0]);
                }
            });
        });
    });

    describe('3. Tourism Suite', () => {
        tourismData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent}`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('4. Permits Suite', () => {
        permitsData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent}`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('5. Tariffs Suite', () => {
        tariffsData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent}`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('6. Investments Suite', () => {
        investmentsData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent}`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('7. Comparisons Suite', () => {
        comparisonsData.forEach((tc) => {
            it(`should handle comparison query "${tc.input}"`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
                const entities = extractEntitiesFromQuery(tc.input);
                tc.expectedEntities.forEach(ent => {
                    expect(entities).toContain(ent);
                });
            });
        });
    });

    describe('8. Spelling Suite', () => {
        spellingData.forEach((tc) => {
            it(`should handle typo input "${tc.input}"`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('9. Context Sequence Suite', () => {
        contextData.forEach((tc, idx) => {
            it(`sequence #${idx + 1} turn ${tc.targetTurn} should resolve context`, () => {
                const targetQuery = tc.sequence[tc.targetTurn];
                const activeEntities = tc.expectedEntities;
                const intent = classifyUserIntent(targetQuery, activeEntities.length);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('10. Unsupported / Escalation Suite', () => {
        unsupportedData.forEach((tc) => {
            it(`should reject unsupported query "${tc.input}"`, () => {
                const intent = classifyUserIntent(tc.input);
                const retrieved = searchWebsiteContent(tc.input, intent, tc.expectedEntities);
                const relevance = evaluateIntentRelevance(intent, retrieved.context, tc.expectedEntities, tc.input);
                expect(relevance.isRelevant).toBe(tc.expectedSupported);
            });
        });
    });

    describe('11. Organizations Comparison Suite', () => {
        organizationsData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent}`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
            });
        });
    });

    describe('12. TAWA Identity & Negative Autocorrect Suite', () => {
        tawaIdentityData.forEach((tc) => {
            it(`should classify "${tc.input}" as ${tc.expectedIntent} with entity TAWA`, () => {
                const intent = classifyUserIntent(tc.input);
                expect(intent).toBe(tc.expectedIntent);
                const pipeline = processInputPipeline(tc.input);
                // CRITICAL NEGATIVE TEST: "tawa" must NEVER be normalized or clarified as "sawa"!
                const hasSawaClarification = pipeline.mediumConfidenceCandidates.some(c => c.candidate.toLowerCase() === 'sawa');
                expect(hasSawaClarification).toBe(false);
            });
        });

        it('CRITICAL NEGATIVE TEST: "tawa ni nini" must NEVER yield "sawa" candidate', () => {
            const pipeline = processInputPipeline('tawa ni nini');
            const hasSawa = pipeline.mediumConfidenceCandidates.some(c => c.candidate.toLowerCase() === 'sawa');
            expect(hasSawa).toBe(false);
            expect(pipeline.normalizedQuery).toContain('tawa');
        });
    });

    describe('13. Wildlife & Species Suite', () => {
        it('CRITICAL TEST: "simba" must classify as WILDLIFE and NEVER yield "Umba River GCA" candidate', async () => {
            const pipeline = processInputPipeline('simba');
            const hasUmba = pipeline.mediumConfidenceCandidates.some(c => c.candidate.toLowerCase().includes('umba'));
            expect(hasUmba).toBe(false);
            expect(pipeline.mediumConfidenceCandidates.length).toBe(0);

            const intent = classifyUserIntent('simba');
            expect(intent).toBe('WILDLIFE');

            const entities = extractEntitiesFromQuery('simba');
            expect(entities.length).toBe(0);

            const retrieved = await searchWebsiteContent('simba', 'WILDLIFE', []);
            expect(retrieved.context.toLowerCase()).toContain('simba');
        });

        it('should classify individual animal queries as WILDLIFE', () => {
            ['tembo', 'twiga', 'chui', 'kifaru', 'nyati', 'pundamilia', 'lion', 'elephant', 'leopard'].forEach(animal => {
                const intent = classifyUserIntent(animal);
                expect(intent).toBe('WILDLIFE');
                const pipeline = processInputPipeline(animal);
                expect(pipeline.mediumConfidenceCandidates.length).toBe(0);
            });
        });
    });

});

