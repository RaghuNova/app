import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
  Dimensions,
} from "react-native";
import { useState, useRef, useEffect } from "react";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SCREEN_HEIGHT = Dimensions.get("window").height;

// Enhanced Purple & AI Theme Color Scheme
const PURPLE_THEME = {
  dark: {
    primary: "#0a0e27", // Deep space blue-black
    secondary: "#a78bfa", // Lighter purple
    accent: "#ec4899", // Hot pink/magenta
    accentBright: "#f472b6", // Bright pink
    text: "#f3f4f6",
    textSecondary: "#d1d5db",
    cardBg: "#111827", // Card background
    border: "#7c3aed", // Deep purple border
  },
  light: {
    primary: "#f8f6ff",
    secondary: "#9d4edd",
    accent: "#c77dff",
    accentBright: "#e0aaff",
    text: "#1a0033",
    textSecondary: "#666",
    cardBg: "#ede7f6",
    border: "#9d4edd",
  },
};

// Starfield Animation Component
const StarfieldBackground = ({ isDark }) => {
  const stars = useRef(
    Array.from({ length: 50 }, () => ({
      x: Math.random() * SCREEN_WIDTH,
      y: Math.random() * SCREEN_HEIGHT,
      opacity: Math.random() * 0.7 + 0.3,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3000 + 2000,
    }))
  ).current;

  const animations = useRef(stars.map(() => new Animated.Value(1))).current;

  useEffect(() => {
    const animateStars = () => {
      animations.forEach((anim, index) => {
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 0.3,
            duration: stars[index].duration,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 1,
            duration: stars[index].duration,
            useNativeDriver: true,
          }),
        ]).start(() => animateStars());
      });
    };

    animateStars();
  }, []);

  if (!isDark) return null;

  return (
    <View style={styles.starfieldContainer}>
      {stars.map((star, index) => (
        <Animated.View
          key={index}
          style={[
            styles.star,
            {
              left: star.x,
              top: star.y,
              width: star.size,
              height: star.size,
              opacity: animations[index],
            },
          ]}
        />
      ))}
    </View>
  );
};

const pages = ["home", "about", "skills", "projects", "contact"];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");
  const theme = isDark ? PURPLE_THEME.dark : PURPLE_THEME.light;

  const skills = [
    { name: "JavaScript", level: "90%", icon: "📜" },
    { name: "CSS / HTML", level: "90%", icon: "🎨" },
    { name: "React", level: "85%", icon: "⚛️" },
    { name: "React Native", level: "80%", icon: "📱" },
    { name: "Machine Learning", level: "75%", level2: "2 yrs exp", icon: "🤖" },
    { name: "Generative AI", level: "75%", level2: "2 yrs exp", icon: "✨" },
  ];

  const projects = [
    { title: "Portfolio App", desc: "React Native with Iron Man theme", date: "2025", icon: "🦾" },
    { title: "Trainer Search", desc: "Mobile app for fitness trainers", date: "2024", icon: "💪" },
    { title: "AI Chatbot", desc: "GenAI powered conversation app", date: "2024", icon: "🤖" },
    { title: "ML Predictor", desc: "Machine learning prediction model", date: "2023", icon: "📊" },
  ];

  // Home Page
  const HomePage = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Hero with Arc Reactor Effect */}
      <View
        style={[
          styles.heroSection,
          {
            backgroundColor: theme.primary,
            borderBottomWidth: 3,
            borderBottomColor: theme.secondary,
          },
        ]}
      >
        <Text style={[styles.ironArcReactor, { color: theme.accent }]}>
          ◉◉◉◉◉
        </Text>
        <Text style={[styles.heroName, { color: theme.secondary }]}>
          RAGHAVENDRA N
        </Text>
        <Text style={[styles.heroRole, { color: theme.accent }]}>
          AI DEVELOPER • TECH SPECIALIST
        </Text>
        <Text style={[styles.heroDesc, { color: theme.textSecondary }]}>
          Building the future with React, Mobile & AI. Genius, Billionaire,
          Playboy, Coder.
        </Text>
        <Text style={[styles.arcReactorLine, { color: theme.secondary }]}>
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━
        </Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View
          style={[
            styles.statBox,
            {
              backgroundColor: theme.cardBg,
              borderColor: theme.secondary,
              borderWidth: 2,
            },
          ]}
        >
          <Text style={[styles.statNumber, { color: theme.secondary }]}>
            6+
          </Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
            Skills
          </Text>
        </View>
        <View
          style={[
            styles.statBox,
            {
              backgroundColor: theme.cardBg,
              borderColor: theme.secondary,
              borderWidth: 2,
            },
          ]}
        >
          <Text style={[styles.statNumber, { color: theme.accent }]}>
            4+
          </Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
            Projects
          </Text>
        </View>
        <View
          style={[
            styles.statBox,
            {
              backgroundColor: theme.cardBg,
              borderColor: theme.secondary,
              borderWidth: 2,
            },
          ]}
        >
          <Text style={[styles.statNumber, { color: theme.secondary }]}>
            2+
          </Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
            Years AI
          </Text>
        </View>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );

  // About Page
  const AboutPage = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View
        style={[
          styles.pageSection,
          { backgroundColor: theme.cardBg, borderColor: theme.secondary },
        ]}
      >
        <Text
          style={[styles.pageTitle, { color: theme.secondary }]}
        >
          🦾 ABOUT STARK LABS
        </Text>
        <Text
          style={[styles.pageText, { color: theme.textSecondary }]}
        >
          I'm a full-stack developer and AI enthusiast with a passion for
          innovation. Like Tony Stark, I believe in building cutting-edge
          technology that pushes boundaries. With 2+ years in Machine Learning
          and GenAI, I create intelligent solutions that solve real-world
          problems.
        </Text>

        <Text
          style={[
            styles.pageSubtitle,
            { color: theme.secondary, marginTop: 20 },
          ]}
        >
          ⚡ Core Values
        </Text>
        <Text
          style={[styles.pageText, { color: theme.textSecondary }]}
        >
          • Innovation First{"\n"}
          • Build Elegantly{"\n"}
          • Solve Problems{"\n"}
          • Never Stop Learning
        </Text>
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );

  // Skills Page
  const SkillsPage = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View
        style={[
          styles.pageSection,
          { backgroundColor: theme.cardBg, borderColor: theme.secondary },
        ]}
      >
        <Text
          style={[styles.pageTitle, { color: theme.secondary }]}
        >
          ⚙️ TECH ARSENAL
        </Text>

        {skills.map((skill, index) => (
          <View key={index} style={styles.skillItem}>
            <View style={styles.skillHeader}>
              <Text style={[styles.skillName, { color: theme.text }]}>
                {skill.icon} {skill.name}
              </Text>
              <View>
                <Text style={[styles.skillLevel, { color: theme.accent }]}>
                  {skill.level}
                </Text>
                {skill.level2 && (
                  <Text
                    style={[styles.skillExp, { color: theme.textSecondary }]}
                  >
                    {skill.level2}
                  </Text>
                )}
              </View>
            </View>
            <View
              style={[styles.skillBar, { backgroundColor: theme.border }]}
            >
              <View
                style={[
                  styles.skillProgress,
                  {
                    backgroundColor: theme.accent,
                    width: skill.level,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );

  // Projects Page
  const ProjectsPage = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View
        style={[
          styles.pageSection,
          { backgroundColor: theme.cardBg, borderColor: theme.secondary },
        ]}
      >
        <Text
          style={[styles.pageTitle, { color: theme.secondary }]}
        >
          🚀 MISSION LOG
        </Text>

        {projects.map((project, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.projectCard,
              {
                backgroundColor: theme.primary,
                borderColor: theme.secondary,
                borderWidth: 2,
              },
            ]}
          >
            <View style={styles.projectHeader}>
              <Text style={[styles.projectTitle, { color: theme.secondary }]}>
                {project.icon} {project.title}
              </Text>
              <Text style={[styles.projectDate, { color: theme.accent }]}>
                {project.date}
              </Text>
            </View>
            <Text
              style={[styles.projectDesc, { color: theme.textSecondary }]}
            >
              {project.desc}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );

  // Contact Page
  const ContactPage = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View
        style={[
          styles.pageSection,
          { backgroundColor: theme.cardBg, borderColor: theme.secondary },
        ]}
      >
        <Text
          style={[styles.pageTitle, { color: theme.secondary }]}
        >
          📡 CONTACT STARK
        </Text>
        <Text
          style={[styles.pageText, { color: theme.textSecondary }]}
        >
          Let's build something extraordinary together. Reach out to me on any
          platform.
        </Text>

        <TouchableOpacity
          style={[
            styles.contactBtn,
            { backgroundColor: theme.accent, marginTop: 20 },
          ]}
          onPress={() => Linking.openURL("mailto:raghavendra@example.com")}
        >
          <Text style={[styles.contactBtnText, { color: theme.primary }]}>
            📧 Send Email
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.contactBtn,
            {
              backgroundColor: "transparent",
              borderColor: theme.secondary,
              borderWidth: 2,
              marginTop: 12,
            },
          ]}
          onPress={() => Linking.openURL("https://github.com/RaghuNova")}
        >
          <Text style={[styles.contactBtnText, { color: theme.secondary }]}>
            💻 GitHub Profile
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.contactBtn,
            {
              backgroundColor: "transparent",
              borderColor: theme.secondary,
              borderWidth: 2,
              marginTop: 12,
            },
          ]}
          onPress={() => Linking.openURL("https://linkedin.com")}
        >
          <Text style={[styles.contactBtnText, { color: theme.secondary }]}>
            💼 LinkedIn
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "about":
        return <AboutPage />;
      case "skills":
        return <SkillsPage />;
      case "projects":
        return <ProjectsPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Starfield Background Animation */}
      {isDark && <StarfieldBackground isDark={isDark} />}

      {/* Top Navbar with Navigation Tabs */}
      <View
        style={[
          styles.topNav,
          {
            backgroundColor: theme.primary,
            borderBottomColor: theme.secondary,
            borderBottomWidth: 2,
          },
        ]}
      >
        <View style={styles.navHeader}>
          <Text style={[styles.logo, { color: theme.secondary }]}>⚡ STARK</Text>
          <TouchableOpacity
            style={[
              styles.themeToggle,
              { backgroundColor: theme.secondary, borderColor: theme.secondary },
            ]}
            onPress={() => setIsDark(!isDark)}
          >
            <Text style={{ fontSize: 16 }}>{isDark ? "☀️" : "🌙"}</Text>
          </TouchableOpacity>
        </View>

        {/* Navigation Tabs - Horizontal */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
        >
          {pages.map((page) => (
            <TouchableOpacity
              key={page}
              style={[
                styles.navTabTop,
                {
                  borderBottomColor:
                    currentPage === page ? theme.accent : "transparent",
                  borderBottomWidth: currentPage === page ? 3 : 0,
                },
              ]}
              onPress={() => setCurrentPage(page)}
            >
              <Text
                style={[
                  styles.navTabTextTop,
                  {
                    color: currentPage === page ? theme.accent : theme.textSecondary,
                    fontWeight: currentPage === page ? "bold" : "500",
                  },
                ]}
              >
                {page.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Page Content */}
      <View style={{ flex: 1, zIndex: 5 }}>{renderPage()}</View>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.primary,
            borderTopColor: theme.secondary,
            borderTopWidth: 1,
            zIndex: 10,
          },
        ]}
      >
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          © 2025 Raghavendra N • STARK LABS
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  starfieldContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
    pointerEvents: "none",
  },
  star: {
    position: "absolute",
    backgroundColor: "#a78bfa",
    borderRadius: 50,
  },
  topNav: {
    paddingTop: 40,
    paddingBottom: 0,
    paddingHorizontal: 20,
    zIndex: 10,
  },
  navHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  themeToggle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
  },
  tabsScroll: {
    marginBottom: 0,
    zIndex: 15,
  },
  navTabTop: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  navTabTextTop: {
    fontSize: 12,
    letterSpacing: 0.5,
  },
  heroSection: {
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  ironArcReactor: {
    fontSize: 28,
    letterSpacing: 8,
    marginBottom: 10,
  },
  heroName: {
    fontSize: 38,
    fontWeight: "bold",
    letterSpacing: 3,
    marginBottom: 8,
  },
  heroRole: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 1,
    marginBottom: 15,
  },
  heroDesc: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 15,
  },
  arcReactorLine: {
    fontSize: 12,
    marginTop: 15,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    justifyContent: "space-around",
    marginVertical: 20,
  },
  statBox: {
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  pageSection: {
    margin: 15,
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    letterSpacing: 1,
  },
  pageSubtitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  pageText: {
    fontSize: 14,
    lineHeight: 22,
  },
  skillItem: {
    marginBottom: 18,
  },
  skillHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  skillName: {
    fontSize: 14,
    fontWeight: "600",
  },
  skillLevel: {
    fontSize: 12,
    fontWeight: "bold",
  },
  skillExp: {
    fontSize: 11,
    fontWeight: "500",
  },
  skillBar: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  skillProgress: {
    height: 6,
    borderRadius: 3,
  },
  projectCard: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
  },
  projectDate: {
    fontSize: 12,
    fontWeight: "600",
  },
  projectDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  contactBtn: {
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  contactBtnText: {
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  footer: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerText: {
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.5,
  },
});
