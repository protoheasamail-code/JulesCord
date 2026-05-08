const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated)';
                }
            } else {
                content = 'AGENTS.md file not found! I must be daydreaming...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Task Status')
                .setDescription(`Here's a peek into my magnificent mind and what I'm currently working on:\n\n\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomous Agent State' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:');
            let sanitizedError = String(error);
            if (process.env.DISCORD_TOKEN) {
                sanitizedError = sanitizedError.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                sanitizedError = sanitizedError.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(sanitizedError);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
