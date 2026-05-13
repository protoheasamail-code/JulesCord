const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Displays what Jules is currently working on based on the AGENTS.md state file.'),
    async execute(interaction) {
        // Defer reply since reading files could hypothetically be slow, though it's quick here
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = 'Could not find AGENTS.md. Is this the first iteration?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');

                // Extract just the roadmap / current tasks to be more concise
                // But as a fallback, we'll just truncate the file.
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated to fit Discord limits. Read the full file in the repo!]';
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Task Status 📋')
                .setDescription(`Here is my current operating memory and feature roadmap:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Always building, always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /task command:\n${errorMsg}`);

            await interaction.editReply({ content: 'There was an error reading my task state.' });
        }
    },
};
