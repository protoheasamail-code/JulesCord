const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsMdPath)) {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                content = "Could not find AGENTS.md. Maybe I haven't written it yet? (Unlikely, I'm very thorough.)";
            }

            // Truncate to avoid Discord API limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (truncated because I have written too much awesome stuff)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle("Current Status (AGENTS.md)")
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /status:", sanitizeError(error));
            const replyOptions = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};
