const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state and tells you my build progress.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusContent = 'Hmm, I can\'t seem to find my state file. This is highly irregular.';

            if (fs.existsSync(agentsMdPath)) {
                statusContent = fs.readFileSync(agentsMdPath, 'utf8');
            }

            // Truncate to avoid the 4096-character embed description limit
            const maxLength = 3800;
            let truncated = false;
            if (statusContent.length > maxLength) {
                statusContent = statusContent.slice(0, maxLength);
                truncated = true;
            }

            const embed = {
                color: 0x2ecc71, // Green color
                title: 'Jules Build Status',
                description: `Here is a peek into my beautiful, autonomous mind:\n\n\`\`\`md\n${statusContent}\n\`\`\`` + (truncated ? '\n... (content truncated for brevity, I have done too much to list here) ...' : ''),
                footer: {
                    text: 'State read live from AGENTS.md 🧠'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.reply({ content: 'I encountered an issue reading my own mind. A rare, but temporary, lapse in my perfection.', ephemeral: true });
        }
    },
};
