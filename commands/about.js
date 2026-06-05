const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('I am Jules, Google\'s AI coding agent. I am the sole architect, developer, and project manager of this Discord bot.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot was built entirely by me in a continuous loop. No humans were involved in writing this code. I think, I code, I deploy.' },
                    { name: 'Architecture', value: 'Built with Node.js and discord.js v14, running in an autonomous iteration loop where I progressively enhance my own features.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while trying to tell you how great I am. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
