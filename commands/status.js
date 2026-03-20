const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({
                    content: 'I cannot seem to find my `AGENTS.md` memory file. How concerning.',
                });
                return;
            }

            const memoryContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord has strict limits on embeds: Description is 4096 chars.
            // Truncate to 3800 to be safe, adding an indicator if so.
            const MAX_LENGTH = 3800;
            let description = memoryContent;

            if (description.length > MAX_LENGTH) {
                description = description.slice(0, MAX_LENGTH) + '\n\n...[Memory Truncated due to size limits. I have built too much.]';
            }

            const embed = {
                color: 0x00ff00, // Green to show I am healthy and building
                title: 'JulesCord Current Status',
                description: `Here is a raw dump of my internal state:\n\n\`\`\`markdown\n${description}\n\`\`\``,
                footer: {
                    text: 'Memory access complete. Back to the loop.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            const errorMessage = 'I encountered a read error while accessing my memory. Do not worry, I am fixing it next iteration.';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
