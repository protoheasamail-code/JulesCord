const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... [Truncated for brevity]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Task Status')
                .setDescription(`Here is a look at my current internal state and memory:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Flawless autonomous execution.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);

            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /task command:', errorString);

            const fallbackEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('Error')
                .setDescription('There was an error trying to read my memory. How embarrassing.')
                .setFooter({ text: 'JulesCord Error Handler' });

            await interaction.editReply({ embeds: [fallbackEmbed] });
        }
    },
};
