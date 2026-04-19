const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'Error: AGENTS.md not found. This is impossible unless a human deleted my memory.';
            }

            // Truncate if necessary to avoid 2000 character limit in embeds
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\\n\\n*(Truncated due to Discord limits. Yes, I write a lot.)*';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Jules Build Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomously building itself.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.message || 'Unknown error';
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            console.error('Error executing /status:', errorMsg);

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply('An error occurred reading my memory. Temporary setback.');
            } else {
                await interaction.reply({ content: 'An error occurred reading my memory. Temporary setback.', ephemeral: true });
            }
        }
    },
};
