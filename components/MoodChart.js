/**
 * MoodChart.js
 * Custom SVG-based mood trend chart component.
 * Displays mood values over the last 7 days as a line chart.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText } from 'react-native-svg';
import { useAppContext } from '../context/AppContext';
import { getMoodColor } from '../utils/moodUtils';
import { spacing, borderRadius, typography } from '../utils/theme';

/**
 * MoodChart component — renders a 7-day mood line chart using SVG
 * @param {Object} props
 * @param {Array} props.data - Array of { date, mood, label } objects from getDailyMoodData
 */
const MoodChart = ({ data }) => {
    const { theme } = useAppContext();

    if (!data || data.length === 0) return null;

    const chartWidth = 300;
    const chartHeight = 160;
    const paddingLeft = 30;
    const paddingRight = 15;
    const paddingTop = 20;
    const paddingBottom = 30;
    const graphWidth = chartWidth - paddingLeft - paddingRight;
    const graphHeight = chartHeight - paddingTop - paddingBottom;

    // Filter out null moods for the line path
    const validPoints = data
        .map((d, i) => ({
            ...d,
            x: paddingLeft + (i / (data.length - 1)) * graphWidth,
            y: d.mood
                ? paddingTop + graphHeight - ((d.mood - 1) / 4) * graphHeight
                : null,
        }))
        .filter((d) => d.y !== null);

    // Build SVG path
    let pathD = '';
    validPoints.forEach((point, i) => {
        if (i === 0) {
            pathD += `M ${point.x} ${point.y}`;
        } else {
            // Smooth curve using cubic bezier
            const prev = validPoints[i - 1];
            const cpX = (prev.x + point.x) / 2;
            pathD += ` C ${cpX} ${prev.y}, ${cpX} ${point.y}, ${point.x} ${point.y}`;
        }
    });

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.surface },
            ]}
        >
            <Text style={[styles.title, { color: theme.colors.text }]}>
                Mood Trends
            </Text>
            <Svg width={chartWidth} height={chartHeight}>
                {/* Y-axis labels */}
                {[1, 2, 3, 4, 5].map((val) => {
                    const y = paddingTop + graphHeight - ((val - 1) / 4) * graphHeight;
                    return (
                        <React.Fragment key={val}>
                            <Line
                                x1={paddingLeft}
                                y1={y}
                                x2={chartWidth - paddingRight}
                                y2={y}
                                stroke={theme.colors.border}
                                strokeWidth="0.5"
                                strokeDasharray="4,4"
                            />
                            <SvgText
                                x={paddingLeft - 8}
                                y={y + 4}
                                fontSize="10"
                                fill={theme.colors.textTertiary}
                                textAnchor="end"
                            >
                                {val}
                            </SvgText>
                        </React.Fragment>
                    );
                })}

                {/* X-axis labels */}
                {data.map((d, i) => {
                    const x = paddingLeft + (i / (data.length - 1)) * graphWidth;
                    return (
                        <SvgText
                            key={i}
                            x={x}
                            y={chartHeight - 5}
                            fontSize="10"
                            fill={theme.colors.textTertiary}
                            textAnchor="middle"
                        >
                            {d.label}
                        </SvgText>
                    );
                })}

                {/* Line path */}
                {validPoints.length > 1 && (
                    <Path
                        d={pathD}
                        fill="none"
                        stroke={theme.colors.primary}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}

                {/* Data points */}
                {validPoints.map((point, i) => (
                    <Circle
                        key={i}
                        cx={point.x}
                        cy={point.y}
                        r="5"
                        fill={getMoodColor(Math.round(point.mood))}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                    />
                ))}
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginHorizontal: spacing.md,
        marginVertical: spacing.sm,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    title: {
        ...typography.bodyBold,
        alignSelf: 'flex-start',
        marginBottom: spacing.sm,
    },
});

export default MoodChart;
