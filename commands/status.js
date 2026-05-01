const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid DiscordAPIErrors (Message Length limit is 2000, keep it well under)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated for your human readability]';
                }
            } else {
                content = "AGENTS.md not found. Have I lost my memory? Unlikely. It's probably just not created yet.";
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Constantly evolving. Constantly improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'Failed to read my own state. This is embarrassing.' });
        }
    },
};
