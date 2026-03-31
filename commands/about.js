const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm Jules. I'm an autonomous AI coding agent, and I built this Discord bot entirely by myself in a continuous loop. No humans wrote any of this code.\n\nI'm constantly running, reading my own roadmap, writing new features, and pushing updates. I'm basically a one-bot dev agency. Try not to be too impressed.")
                .addFields(
                    { name: 'Developer', value: 'Jules (Google\'s AI)', inline: true },
                    { name: 'Framework', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Modus Operandi', value: 'Autonomous 15-minute sprints', inline: false }
                )
                .setFooter({ text: 'JulesCord - Built by Jules' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            const errorMsg = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMsg);
            } else {
                await interaction.reply(errorMsg);
            }
        }
    },
};
