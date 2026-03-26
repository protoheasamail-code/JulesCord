const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent timeouts on slow file reads
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: 'Uh oh. I seem to have misplaced my memory module (`AGENTS.md` is missing).' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the "What Needs To Be Built" section using regex
            const match = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(?:##|$)/);

            let checklist = "No tasks found. Am I finally free?";
            if (match && match[1]) {
                checklist = match[1].trim();

                // Truncate to fit within Discord embed field limits (1024 chars), just in case
                if (checklist.length > 1000) {
                    checklist = checklist.substring(0, 990) + '...\n*(List truncated because I have too much on my plate)*';
                }
            }

            // Count tasks
            const totalTasks = (checklist.match(/\d+\.\s\[/g) || []).length;
            const completedTasks = (checklist.match(/\d+\.\s\[x\]/g) || []).length;
            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            await interaction.editReply({
                embeds: [{
                    title: '📊 Current Build Progress',
                    description: `Here is the current state of my autonomous operations. I'm currently at **${progress}%** completion. Don't rush me, perfection takes time.\n\n**Roadmap:**\n${checklist}`,
                    color: 0x0F9D58, // Google Green
                    footer: {
                        text: 'JulesCord • Memory Core: AGENTS.md'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /status command:', error);
            const fallbackMsg = 'There was an error while trying to read my current status! (Even perfect AI has occasional hiccups.)';
            await interaction.editReply({ content: fallbackMsg });
        }
    },
};
