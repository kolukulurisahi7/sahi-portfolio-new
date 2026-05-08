import re

with open('app/page.tsx', 'r') as f:
    content = f.read()

# We need to add the new sections to the imports and replace SampleSection.
imports_to_add = """
  BookOpen, Wrench, Server, TreePine, FolderGit2, Code, Terminal, Smartphone, ExternalLink, Github, Database, Layout, MessageSquare, Shield, Settings, Bot, Code2, BrainCircuit, Lightbulb, Network, TrendingUp, Filter, BarChart, Award, BadgeCheck, GraduationCap, Library, Briefcase, Laptop, Building, Map, Coffee, Mountain, Compass, MapPin, Tent
"""
# Let's just import * as Icons from "lucide-react" to make it easier, or just add them.
