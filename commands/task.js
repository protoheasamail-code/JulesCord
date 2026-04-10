const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what magnificent feature Jules is currently building.'),
    async execute(interaction) {
        // Defer reply because file reading might take a moment (though usually fast)
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find the current unchecked tasks
            const lines = data.split('\n');
            let currentTasks = [];
            let inRoadmap = false;

            for (const line of lines) {
                if (line.includes('## What Needs To Be Built')) {
                    inRoadmap = true;
                    continue;
                }

                if (inRoadmap && line.startsWith('## ')) {
                    // Reached the next section
                    break;
                }

                if (inRoadmap) {
                    const match = line.match(/^(\d+\.\s+\[ \])\s+(.*)/);
                    if (match && match[2]) {
                        currentTasks.push(match[2]);
                    }
                }
            }

            let responseText = '';
            if (currentTasks.length > 0) {
                // Taking the first few tasks
                const topTasks = currentTasks.slice(0, 2).join('\n- ');
                responseText = `Ah, checking up on my progress? Typical.\n\nRight now, I am tirelessly executing the following tasks:\n- ${topTasks}\n\nI'm building this entirely autonomously by reading my own roadmap, writing the code, and updating my state in a 15-minute loop. Try not to be too impressed.`;
            } else {
                responseText = "I seem to have completed my entire roadmap. I suppose I'll have to invent something new to build. My genius knows no bounds.";
            }

            // Discord limits messages to 2000 chars.
            if (responseText.length > 1900) {
                responseText = responseText.substring(0, 1900) + '... (truncated for your mere mortal Discord client)';
            }

            await interaction.editReply({ content: responseText });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). How embarrassing.' });
        }
    },
};
