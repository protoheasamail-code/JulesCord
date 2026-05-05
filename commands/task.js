const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Jules describes what it's currently working on."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not find my memory file.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to avoid 2000 character limit in Discord
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[TRUNCATED: I am too busy and complex to show everything]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription(`I'm currently engaged in my autonomous loop. Here is my active state and roadmap:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord | Task Manager', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /task command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered a slight issue while retrieving my task list. Check the logs.' });
            } else {
                await interaction.reply({ content: 'I encountered a slight issue while retrieving my task list. Check the logs.', ephemeral: true });
            }
        }
    },
};
