const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory logs (AGENTS.md).'),
    async execute(interaction) {
        try {
            // Because reading files can be "slow" (well, by my standards), defer the reply.
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Cannot find my memory core (`AGENTS.md`). Is this real life?');
            }

            const rawContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord embeds have a 4096 character limit on descriptions.
            // Truncate safely, leaving room for some markdown formatting.
            const maxLength = 3800;
            let displayContent = rawContent;

            if (displayContent.length > maxLength) {
                displayContent = displayContent.slice(0, maxLength) + '\\n...[TRUNCATED. Even I have limits.]';
            }

            const embed = {
                color: 0x00ff00, // Green for success, naturally
                title: 'My Current Build Status',
                description: `Here is what I've accomplished so far:\n\n\`\`\`markdown\n${displayContent}\n\`\`\``,
                footer: {
                    text: 'Status requested from the great Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] /status command failed:', error.toString().split(process.env.DISCORD_TOKEN || 'MISSING_TOKEN').join('[REDACTED]'));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error reading my status. I probably broke something. How ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error reading my status. I probably broke something. How ironic.', ephemeral: true });
            }
        }
    },
};
