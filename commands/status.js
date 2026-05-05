const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress of myself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'Oops, I cannot find my own AGENTS.md state file. Am I having an existential crisis?';
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length. I have too much progress.]';
            }

            const embed = new EmbedBuilder()
                .setColor('#2ECC71')
                .setTitle('Current Build Status')
                .setDescription("Here is my current internal state, directly from my memory. I'm making excellent progress, autonomous as always.\n\n```markdown\n" + content + "\n```")
                .setFooter({ text: 'Status retrieved autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status] ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Failed to retrieve my status. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Failed to retrieve my status. How embarrassing.', ephemeral: true });
            }
        }
    },
};
