const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check on my flawless autonomous progress.'),
    async execute(interaction) {
        // Use deferReply to prevent the interaction from timing out if reading is slow
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. This is impossible... unless someone deleted my memory.';
            }

            // Discord has a strict limit on embed descriptions (4096 characters).
            // We'll truncate it to 1800 to be safe and leave room for personality.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for your human attention span]...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`Here is a glimpse into my master plan and current progress:\n\n\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Status reported flawlessly.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command: ${errorMsg}`);

            await interaction.editReply({ content: 'An error occurred while fetching my status. Even geniuses have bad days.' });
        }
    },
};
