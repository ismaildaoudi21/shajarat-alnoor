// src/components/TreeVisualization.tsx

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { 
  Path, 
  Circle, 
  Defs, 
  LinearGradient, 
  Stop, 
  G, 
  Ellipse,
  Rect 
} from 'react-native-svg';
import { TreeProps } from '../types';
import { COLORS } from '../constants';

const { width } = Dimensions.get('window');

const TreeVisualization: React.FC<TreeProps> = ({ goodScore, badScore }) => {
  const totalScore = goodScore + badScore;
  const goodRatio = totalScore > 0 ? goodScore / totalScore : 0.5;
  
  // Tree health based on good score (max at 30 points)
  const treeHealth = Math.min(goodScore / 30, 1);
  // Thorn level based on bad score (max at 15 points)
  const thornLevel = Math.min(badScore / 15, 1);
  
  // Dynamic colors based on health
  const leafGreen = Math.round(100 + treeHealth * 139);
  const treeColor = `rgb(34, ${leafGreen}, 34)`;
  const leafOpacity = 0.4 + treeHealth * 0.6;
  
  // Number of fruits based on good score
  const fruitCount = Math.floor(treeHealth * 10);
  
  // Generate fruit positions
  const fruits = React.useMemo(() => {
    return Array.from({ length: fruitCount }, (_, i) => ({
      cx: 120 + (i % 5) * 45 + (Math.sin(i * 2.5) * 15),
      cy: 60 + Math.floor(i / 5) * 35 + (Math.cos(i * 1.7) * 10),
      r: 6 + (i % 3) * 2,
      color: i % 3 === 0 ? '#FF6B6B' : i % 3 === 1 ? '#FFD93D' : '#FF8E53',
    }));
  }, [fruitCount]);

  return (
    <View style={styles.container}>
      <Svg width={width * 0.9} height={280} viewBox="0 0 400 280">
        <Defs>
          {/* Sky gradient - changes based on good/bad ratio */}
          <LinearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop 
              offset="0%" 
              stopColor={goodRatio > 0.5 ? "#87CEEB" : "#4a4a4a"} 
            />
            <Stop 
              offset="100%" 
              stopColor={goodRatio > 0.5 ? "#E0F6FF" : "#2a2a2a"} 
            />
          </LinearGradient>
          
          {/* Ground gradient */}
          <LinearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop 
              offset="0%" 
              stopColor={goodRatio > 0.5 ? "#8B4513" : "#3d2817"} 
            />
            <Stop 
              offset="100%" 
              stopColor={goodRatio > 0.5 ? "#654321" : "#2a1a0f"} 
            />
          </LinearGradient>
          
          {/* Trunk gradient */}
          <LinearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#5D4037" />
            <Stop offset="50%" stopColor="#8B7355" />
            <Stop offset="100%" stopColor="#5D4037" />
          </LinearGradient>
          
          {/* Leaf gradient */}
          <LinearGradient id="leafGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={treeColor} />
            <Stop offset="100%" stopColor="#1B5E20" />
          </LinearGradient>
        </Defs>
        
        {/* Background Sky */}
        <Rect x="0" y="0" width="400" height="280" fill="url(#skyGrad)" />
        
        {/* Ground */}
        <Ellipse cx="200" cy="275" rx="220" ry="35" fill="url(#groundGrad)" />
        
        {/* Sun or Moon based on ratio */}
        {goodRatio > 0.5 ? (
          <G>
            {/* Sun */}
            <Circle cx="340" cy="50" r="28" fill="#FFD700" opacity={0.95} />
            <Circle cx="340" cy="50" r="35" fill="#FFD700" opacity={0.3} />
            <Circle cx="340" cy="50" r="42" fill="#FFD700" opacity={0.15} />
          </G>
        ) : (
          <G>
            {/* Moon */}
            <Circle cx="340" cy="50" r="22" fill="#C0C0C0" opacity={0.9} />
            <Circle cx="332" cy="45" r="18" fill="#4a4a4a" />
            {/* Stars */}
            <Circle cx="60" cy="40" r="2" fill="#fff" opacity={0.8} />
            <Circle cx="120" cy="25" r="1.5" fill="#fff" opacity={0.6} />
            <Circle cx="280" cy="35" r="2" fill="#fff" opacity={0.7} />
          </G>
        )}
        
        {/* Tree Trunk */}
        <Path
          d={`M182,265 
              Q177,235 180,205 
              Q183,175 187,145 
              Q190,125 193,105 
              L198,100 
              Q202,85 202,70
              L207,70
              Q207,85 211,100
              L216,105
              Q219,125 222,145
              Q226,175 229,205
              Q232,235 227,265
              Z`}
          fill="url(#trunkGrad)"
        />
        
        {/* Main Branches */}
        <G stroke="#5D4037" fill="none" strokeLinecap="round">
          <Path d="M198,100 Q155,80 115,65" strokeWidth="9" />
          <Path d="M211,100 Q250,75 295,60" strokeWidth="9" />
          <Path d="M193,130 Q145,115 100,105" strokeWidth="7" />
          <Path d="M216,130 Q260,110 315,100" strokeWidth="7" />
          <Path d="M190,160 Q155,150 120,145" strokeWidth="5" />
          <Path d="M219,160 Q255,145 290,140" strokeWidth="5" />
        </G>
        
        {/* Leaves/Foliage - size and opacity based on health */}
        <G opacity={leafOpacity}>
          <Circle cx="200" cy="50" r={42 + treeHealth * 18} fill={treeColor} />
          <Circle cx="145" cy="70" r={32 + treeHealth * 14} fill={treeColor} />
          <Circle cx="255" cy="65" r={36 + treeHealth * 16} fill={treeColor} />
          <Circle cx="110" cy="100" r={26 + treeHealth * 12} fill={treeColor} />
          <Circle cx="290" cy="95" r={30 + treeHealth * 14} fill={treeColor} />
          <Circle cx="95" cy="135" r={22 + treeHealth * 10} fill={treeColor} />
          <Circle cx="305" cy="130" r={26 + treeHealth * 12} fill={treeColor} />
          <Circle cx="175" cy="45" r={25 + treeHealth * 10} fill={treeColor} />
          <Circle cx="225" cy="42" r={28 + treeHealth * 12} fill={treeColor} />
        </G>
        
        {/* Fruits */}
        {fruits.map((fruit, i) => (
          <G key={i}>
            <Circle cx={fruit.cx} cy={fruit.cy} r={fruit.r} fill={fruit.color} />
            <Circle 
              cx={fruit.cx - fruit.r * 0.3} 
              cy={fruit.cy - fruit.r * 0.3} 
              r={fruit.r * 0.25} 
              fill="#fff" 
              opacity={0.5} 
            />
          </G>
        ))}
        
        {/* Thorns - grow with bad deeds */}
        {thornLevel > 0 && (
          <G opacity={thornLevel * 0.9}>
            {/* Lower thorns */}
            <Path d="M178,240 L160,218 L178,232" fill="#1a1a1a" />
            <Path d="M231,235 L252,213 L231,227" fill="#1a1a1a" />
            
            {/* Middle thorns */}
            <Path d="M175,210 L152,183 L175,202" fill="#1a1a1a" />
            <Path d="M234,205 L262,178 L234,197" fill="#1a1a1a" />
            
            {thornLevel > 0.4 && (
              <G>
                <Path d="M170,185 L142,153 L170,177" fill="#1a1a1a" />
                <Path d="M239,180 L272,148 L239,172" fill="#1a1a1a" />
              </G>
            )}
            
            {thornLevel > 0.7 && (
              <G>
                <Path d="M165,160 L130,123 L165,152" fill="#1a1a1a" />
                <Path d="M244,155 L285,118 L244,147" fill="#1a1a1a" />
                {/* Wilting leaves */}
                <Path 
                  d="M145,80 Q130,95 120,88" 
                  stroke="#3d3d3d" 
                  strokeWidth="4" 
                  fill="none" 
                  opacity={0.6} 
                />
                <Path 
                  d="M255,75 Q275,90 285,82" 
                  stroke="#3d3d3d" 
                  strokeWidth="4" 
                  fill="none" 
                  opacity={0.6} 
                />
              </G>
            )}
          </G>
        )}
        
        {/* Grass */}
        <G opacity={0.6}>
          {[...Array(12)].map((_, i) => (
            <Path
              key={i}
              d={`M${50 + i * 28},265 Q${52 + i * 28},255 ${48 + i * 28},245`}
              stroke={goodRatio > 0.5 ? "#228B22" : "#1a3d1a"}
              strokeWidth="2"
              fill="none"
            />
          ))}
        </G>
      </Svg>
      
      {/* Score Display */}
      <View style={styles.scoreContainer}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreIcon}>🌳</Text>
          <Text style={[styles.scoreNumber, styles.goodScore]}>{goodScore}</Text>
          <Text style={styles.scoreLabel}>حسنات</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.scoreBox}>
          <Text style={styles.scoreIcon}>🌵</Text>
          <Text style={[styles.scoreNumber, styles.badScore]}>{badScore}</Text>
          <Text style={styles.scoreLabel}>سيئات</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: 25,
    padding: 12,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  scoreBox: {
    alignItems: 'center',
    flex: 1,
  },
  divider: {
    width: 1,
    height: 50,
    backgroundColor: COLORS.border,
  },
  scoreIcon: {
    fontSize: 28,
  },
  scoreNumber: {
    fontSize: 38,
    fontWeight: '800',
    marginTop: 4,
  },
  goodScore: {
    color: COLORS.good,
  },
  badScore: {
    color: COLORS.bad,
  },
  scoreLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 2,
  },
});

export default TreeVisualization;
